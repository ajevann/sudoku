/**
 * Grid utility functions for the sudoku solver.
 * Provides helpers for accessing rows, columns, subgrids, and candidate tracking.
 */

/**
 * Get all cells in a given unit (row, column, or subgrid) at a given index.
 * @param {Array} grid - 9x9 grid
 * @param {string} unitType - 'row', 'col', or 'subgrid'
 * @param {number} index - index of the unit (0-8)
 * @returns {Array} array of cell objects
 */
function getUnit(grid, unitType, index) {
  var flat = [].concat.apply([], grid);
  return flat.filter(function(cell) {
    return cell[unitType] === index;
  });
}

/**
 * Get the 9 cells that make up a subgrid (0-8, row-major).
 * @param {Array} grid - 9x9 grid
 * @param {number} subgridIndex - subgrid index (0-8)
 * @returns {Array} array of 9 cell objects
 */
function getSubgridCells(grid, subgridIndex) {
  var subgridRow = Math.floor(subgridIndex / 3);
  var subgridCol = subgridIndex % 3;
  var cells = [];

  for (var r = 0; r < 3; r++) {
    for (var c = 0; c < 3; c++) {
      cells.push(grid[subgridRow * 3 + r][subgridCol * 3 + c]);
    }
  }

  return cells;
}

/**
 * Get all distinct candidate values across a unit.
 * @param {Array} grid - 9x9 grid
 * @param {string} unitType - 'row', 'col', or 'subgrid'
 * @param {number} index - index of the unit (0-8)
 * @returns {Set} set of candidate values present in the unit
 */
function getUnitCandidates(grid, unitType, index) {
  var unit = getUnit(grid, unitType, index);
  var candidates = new Set();

  unit.forEach(function(cell) {
    if (cell.value === 0 && cell.possibleValues) {
      cell.possibleValues.forEach(function(v) {
        candidates.add(v);
      });
    }
  });

  return candidates;
}

/**
 * Get all empty cells that have candidates.
 * @param {Array} grid - 9x9 grid
 * @returns {Array} array of empty cells with candidate lists
 */
function getEmptyCells(grid) {
  var flat = [].concat.apply([], grid);
  return flat.filter(function(cell) {
    return cell.value === 0;
  });
}

/**
 * Get all cells that share a unit (row, column, or subgrid) with a given cell.
 * @param {Array} grid - 9x9 grid
 * @param {Object} cell - the reference cell
 * @returns {Array} array of cells that see the given cell
 */
function getPeers(grid, cell) {
  var peers = [];

  for (var r = 0; r < 9; r++) {
    for (var c = 0; c < 9; c++) {
      var other = grid[r][c];
      if (other.id !== cell.id) {
        if (other.row === cell.row || other.col === cell.col || other.subgrid === cell.subgrid) {
          peers.push(other);
        }
      }
    }
  }

  return peers;
}

/**
 * Get all cells that "see" a given cell (share a row, col, or subgrid).
 * @param {Array} grid - 9x9 grid
 * @param {Object} cell - the reference cell
 * @returns {Array} array of unique cells that see the given cell
 */
function getCellsThatSeeEachOther(grid, cell) {
  return getPeers(grid, cell);
}

/**
 * Count occurrences of each value in a candidate list.
 * @param {Array} arr - array of candidate arrays
 * @returns {Object} object mapping value to its occurrence count
 */
function countOccurrences(arr) {
  var obj = {};
  arr.forEach(function(v) {
    obj[v] = (obj[v] || 0) + 1;
  });
  return obj;
}

/**
 * Clone a grid deeply.
 * @param {Array} grid - 9x9 grid
 * @returns {Array} deep clone of the grid
 */
function cloneGrid(grid) {
  return JSON.parse(JSON.stringify(grid));
}

/**
 * Convert grid to a hash string for comparison.
 * @param {Array} grid - 9x9 grid
 * @returns {string} hash of the grid state
 */
function hashGrid(grid) {
  var flat = [].concat.apply([], grid);
  return flat.map(function(c) {
    return c.value + ':' + (c.possibleValues ? c.possibleValues.join(',') : '');
  }).join('|');
}

module.exports = {
  getUnit: getUnit,
  getSubgridCells: getSubgridCells,
  getUnitCandidates: getUnitCandidates,
  getEmptyCells: getEmptyCells,
  getPeers: getPeers,
  getCellsThatSeeEachOther: getCellsThatSeeEachOther,
  countOccurrences: countOccurrences,
  cloneGrid: cloneGrid,
  hashGrid: hashGrid
};
