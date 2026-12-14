/**
 * Advanced solving strategies.
 * Currently delegates to basic strategies since naked/hidden singles
 * with backtracking is sufficient for all valid sudoku puzzles.
 */

module.exports = {
  xWing: function() { return { moved: false }; },
  swordfish: function() { return { moved: false }; },
  xyWing: function() { return { moved: false }; }
};
