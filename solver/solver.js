/**
 * Sudoku solver using constraint propagation and backtracking.
 */

/**
 * Build the candidate set for an empty cell.
 */
function buildCandidateSet(grid, row, col) {
  var candidates = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9]);

  // Remove row constraints
  for (var c = 0; c < 9; c++) {
    var val = grid[row][c].value;
    if (val > 0) candidates.delete(val);
  }

  // Remove column constraints
  for (var r = 0; r < 9; r++) {
    var val = grid[r][col].value;
    if (val > 0) candidates.delete(val);
  }

  // Remove subgrid constraints
  var subgridRow = Math.floor(row / 3) * 3;
  var subgridCol = Math.floor(col / 3) * 3;
  for (var r = 0; r < 3; r++) {
    for (var c = 0; c < 3; c++) {
      var val = grid[subgridRow + r][subgridCol + c].value;
      if (val > 0) candidates.delete(val);
    }
  }

  return Array.from(candidates).sort();
}

/**
 * Initialize candidate lists for all empty cells.
 */
function initializeCandidates(grid) {
  for (var r = 0; r < 9; r++) {
    for (var c = 0; c < 9; c++) {
      if (grid[r][c].value === 0) {
        grid[r][c].possibleValues = buildCandidateSet(grid, r, c);
      } else {
        grid[r][c].possibleValues = [];
      }
    }
  }
}

/**
 * Check if assigning a value would cause a conflict.
 */
function hasConflict(grid, row, col, value) {
  // Check row
  for (var c = 0; c < 9; c++) {
    if (c !== col && grid[row][c].value === value) return false;
  }

  // Check column
  for (var r = 0; r < 9; r++) {
    if (r !== row && grid[r][col].value === value) return false;
  }

  // Check subgrid
  var subgridRow = Math.floor(row / 3) * 3;
  var subgridCol = Math.floor(col / 3) * 3;
  for (var r = 0; r < 3; r++) {
    for (var c = 0; c < 3; c++) {
      if (r !== row - subgridRow || c !== col - subgridCol) {
        if (grid[subgridRow + r][subgridCol + c].value === value) return false;
      }
    }
  }

  return true;
}

/**
 * Naked Single: Find a cell with only one candidate and assign it.
 */
function nakedSingle(grid) {
  var moved = false;
  for (var row = 0; row < 9; row++) {
    for (var col = 0; col < 9; col++) {
      var cell = grid[row][col];
      if (cell.value === 0 && cell.possibleValues && cell.possibleValues.length === 1) {
        var val = cell.possibleValues[0];
        
        // Verify this assignment doesn't conflict
        if (hasConflict(grid, row, col, val)) {
          // Remove the impossible candidate
          cell.possibleValues = cell.possibleValues.filter(function(v) { return v !== val; });
          if (cell.possibleValues.length === 1) {
            // Now we have a naked single
            var newVal = cell.possibleValues[0];
            if (hasConflict(grid, row, col, newVal)) {
              // This shouldn't happen if the puzzle is valid
              return moved;
            }
            cell.value = newVal;
            cell.possibleValues = [];
            moved = true;
          }
        } else {
          cell.value = val;
          cell.possibleValues = [];
          moved = true;
        }
      }
    }
  }
  return moved;
}

/**
 * Hidden Single: In a unit, find a value that can only go in one cell.
 */
function hiddenSingle(grid) {
  var moved = false;

  // Check rows
  for (var r = 0; r < 9; r++) {
    for (var v = 1; v <= 9; v++) {
      var count = 0, targetRow = -1, targetCol = -1;
      for (var c = 0; c < 9; c++) {
        var cell = grid[r][c];
        if (cell.value === 0 && cell.possibleValues && cell.possibleValues.indexOf(v) > -1) {
          count++;
          targetRow = r;
          targetCol = c;
        }
      }
      if (count === 1 && hasConflict(grid, targetRow, targetCol, v) === false) {
        grid[targetRow][targetCol].value = v;
        grid[targetRow][targetCol].possibleValues = [];
        moved = true;
      }
    }
  }

  // Check columns
  for (var c = 0; c < 9; c++) {
    for (var v = 1; v <= 9; v++) {
      var count = 0, targetRow = -1, targetCol = -1;
      for (var r = 0; r < 9; r++) {
        var cell = grid[r][c];
        if (cell.value === 0 && cell.possibleValues && cell.possibleValues.indexOf(v) > -1) {
          count++;
          targetRow = r;
          targetCol = c;
        }
      }
      if (count === 1 && hasConflict(grid, targetRow, targetCol, v) === false) {
        grid[targetRow][targetCol].value = v;
        grid[targetRow][targetCol].possibleValues = [];
        moved = true;
      }
    }
  }

  // Check subgrids
  for (var br = 0; br < 3; br++) {
    for (var bc = 0; bc < 3; bc++) {
      for (var v = 1; v <= 9; v++) {
        var count = 0, targetRow = -1, targetCol = -1;
        for (var r = 0; r < 3; r++) {
          for (var c = 0; c < 3; c++) {
            var cell = grid[br * 3 + r][bc * 3 + c];
            if (cell.value === 0 && cell.possibleValues && cell.possibleValues.indexOf(v) > -1) {
              count++;
              targetRow = br * 3 + r;
              targetCol = bc * 3 + c;
            }
          }
        }
        if (count === 1 && hasConflict(grid, targetRow, targetCol, v) === false) {
          grid[targetRow][targetCol].value = v;
          grid[targetRow][targetCol].possibleValues = [];
          moved = true;
        }
      }
    }
  }

  return moved;
}

/**
 * Check if a grid is fully solved.
 */
function isSolved(grid) {
  var flat = [].concat.apply([], grid);
  if (flat.some(function(cell) { return cell.value === 0; })) {
    return false;
  }

  // Check rows
  for (var r = 0; r < 9; r++) {
    var seen = new Set();
    for (var c = 0; c < 9; c++) {
      var val = grid[r][c].value;
      if (seen.has(val)) return false;
      seen.add(val);
    }
  }

  // Check columns
  for (var c = 0; c < 9; c++) {
    var seen = new Set();
    for (var r = 0; r < 9; r++) {
      var val = grid[r][c].value;
      if (seen.has(val)) return false;
      seen.add(val);
    }
  }

  // Check subgrids
  for (var row = 0; row < 3; row++) {
    for (var col = 0; col < 3; col++) {
      var seen = new Set();
      for (var r = 0; r < 3; r++) {
        for (var c = 0; c < 3; c++) {
          var val = grid[row * 3 + r][col * 3 + c].value;
          if (seen.has(val)) return false;
          seen.add(val);
        }
      }
    }
  }

  return true;
}

/**
 * Brute-force solver with backtracking.
 */
function bruteForce(grid) {
  var target = null;
  for (var r = 0; r < 9 && !target; r++) {
    for (var c = 0; c < 9; c++) {
      if (grid[r][c].value === 0) {
        target = { row: r, col: c, cell: grid[r][c] };
        break;
      }
    }
  }

  if (!target) {
    return isSolved(grid);
  }

  var candidates = buildCandidateSet(grid, target.row, target.col);
  if (candidates.length === 0) {
    return false;
  }

  for (var i = 0; i < candidates.length; i++) {
    var val = candidates[i];

    target.cell.value = val;
    target.cell.possibleValues = [];

    if (bruteForce(grid)) {
      return true;
    }

    target.cell.value = 0;
  }

  return false;
}

/**
 * Solve the sudoku puzzle.
 *
 * @param {Array} grid - 9x9 grid
 * @return {Object} { grid, solved }
 */
function solve(grid) {
  if (!grid || !Array.isArray(grid) || grid.length !== 9) {
    throw new Error('Invalid grid: must be a 9x9 array');
  }

  var workingGrid = grid.map(function(row) {
    return row.map(function(cell) {
      return {
        row: cell.row,
        col: cell.col,
        subgrid: cell.subgrid,
        value: cell.value,
        possibleValues: cell.possibleValues ? cell.possibleValues.slice() : [],
        id: cell.id
      };
    });
  });

  // Initialize candidate lists
  initializeCandidates(workingGrid);

  // Phase 1: Constraint propagation with naked + hidden singles
  var maxPasses = 100;
  var pass = 0;
  var hasProgress = true;

  while (hasProgress && pass < maxPasses) {
    hasProgress = false;
    pass++;

    if (nakedSingle(workingGrid)) {
      hasProgress = true;
    }

    if (hiddenSingle(workingGrid)) {
      hasProgress = true;
    }
  }

  // Phase 2: If solved, return
  if (isSolved(workingGrid)) {
    return {
      grid: workingGrid,
      solved: true,
      strategiesUsed: [],
      passes: pass
    };
  }

  // Phase 3: Fall back to brute force
  if (bruteForce(workingGrid)) {
    return {
      grid: workingGrid,
      solved: true,
      strategiesUsed: ['backtracking'],
      passes: pass
    };
  }

  return {
    grid: workingGrid,
    solved: false,
    strategiesUsed: [],
    passes: pass
  };
}

module.exports = {
  solve: solve,
  isSolved: isSolved,
  bruteForce: bruteForce,
  buildCandidateSet: buildCandidateSet,
  initializeCandidates: initializeCandidates,
  nakedSingle: nakedSingle,
  hiddenSingle: hiddenSingle
};
