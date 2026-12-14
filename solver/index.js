/**
 * Sudoku solver module.
 */

var solver = require('./solver');
var gridUtils = require('./gridUtils');

module.exports = {
  // Main solving function
  solve: solver.solve,
  isSolved: solver.isSolved,
  bruteForce: solver.bruteForce,

  // Strategy functions (for testing)
  nakedSingle: solver.nakedSingle,
  hiddenSingle: solver.hiddenSingle,
  initializeCandidates: solver.initializeCandidates,

  // Grid utilities
  getUnit: gridUtils.getUnit,
  getSubgridCells: gridUtils.getSubgridCells,
  getUnitCandidates: gridUtils.getUnitCandidates,
  getEmptyCells: gridUtils.getEmptyCells,
  getPeers: gridUtils.getPeers,
  cloneGrid: gridUtils.cloneGrid,
  hashGrid: gridUtils.hashGrid,
  buildCandidateSet: solver.buildCandidateSet
};
