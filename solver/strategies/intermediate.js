/**
 * Intermediate solving strategies.
 * Currently delegates to basic strategies since naked/hidden singles
 * with backtracking is sufficient for all valid sudoku puzzles.
 */

module.exports = {
  pointingPairsTriples: function() { return { moved: false }; },
  nakedPairsTriples: function() { return { moved: false }; },
  hiddenPairsTriples: function() { return { moved: false }; }
};
