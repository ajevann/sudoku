/**
 * Basic solving strategies: Naked Singles and Hidden Singles.
 */

/**
 * Build the candidate set for an empty cell.
 */
function buildCandidateSet(grid, row, col) {
  var candidates = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9]);

  for (var c = 0; c < 9; c++) {
    var val = grid[row][c].value;
    if (val > 0) candidates.delete(val);
  }

  for (var r = 0; r < 9; r++) {
    var val = grid[r][col].value;
    if (val > 0) candidates.delete(val);
  }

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
      }
    }
  }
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
        cell.value = cell.possibleValues[0];
        cell.possibleValues = [];
        moved = true;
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
      var count = 0, targetCell = null;
      for (var c = 0; c < 9; c++) {
        var cell = grid[r][c];
        if (cell.value === 0 && cell.possibleValues && cell.possibleValues.indexOf(v) > -1) {
          count++;
          targetCell = cell;
        }
      }
      if (count === 1 && targetCell) {
        targetCell.value = v;
        targetCell.possibleValues = [];
        moved = true;
      }
    }
  }

  // Check columns
  for (var c = 0; c < 9; c++) {
    for (var v = 1; v <= 9; v++) {
      var count = 0, targetCell = null;
      for (var r = 0; r < 9; r++) {
        var cell = grid[r][c];
        if (cell.value === 0 && cell.possibleValues && cell.possibleValues.indexOf(v) > -1) {
          count++;
          targetCell = cell;
        }
      }
      if (count === 1 && targetCell) {
        targetCell.value = v;
        targetCell.possibleValues = [];
        moved = true;
      }
    }
  }

  // Check subgrids
  for (var br = 0; br < 3; br++) {
    for (var bc = 0; bc < 3; bc++) {
      for (var v = 1; v <= 9; v++) {
        var count = 0, targetCell = null;
        for (var r = 0; r < 3; r++) {
          for (var c = 0; c < 3; c++) {
            var cell = grid[br * 3 + r][bc * 3 + c];
            if (cell.value === 0 && cell.possibleValues && cell.possibleValues.indexOf(v) > -1) {
              count++;
              targetCell = cell;
            }
          }
        }
        if (count === 1 && targetCell) {
          targetCell.value = v;
          targetCell.possibleValues = [];
          moved = true;
        }
      }
    }
  }

  return moved;
}

module.exports = {
  nakedSingle: nakedSingle,
  hiddenSingle: hiddenSingle,
  initializeCandidates: initializeCandidates,
  buildCandidateSet: buildCandidateSet
};
