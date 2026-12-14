/**
 * Example usage of the sudoku solver.
 */

var solver = require('./solver');

// Create a puzzle with some empty cells
var puzzle = [
  [5, 3, 0, 0, 7, 0, 0, 0, 0],
  [6, 0, 0, 1, 9, 5, 0, 0, 0],
  [0, 9, 8, 0, 0, 0, 0, 6, 0],
  [8, 0, 0, 0, 6, 0, 0, 0, 3],
  [4, 0, 0, 8, 0, 3, 0, 0, 1],
  [7, 0, 0, 0, 2, 0, 0, 0, 6],
  [0, 6, 0, 0, 0, 0, 2, 8, 0],
  [0, 0, 0, 4, 1, 9, 0, 0, 5],
  [0, 0, 0, 0, 8, 0, 0, 7, 9]
];

console.log('Original puzzle:');
for (var r = 0; r < 9; r++) {
  var row = [];
  for (var c = 0; c < 9; c++) {
    if (puzzle[r][c] === 0) {
      row.push('_');
    } else {
      row.push(puzzle[r][c].toString());
    }
  }
  console.log(row.join(' '));
}

// Create a working grid
var grid = [];
for (var r = 0; r < 9; r++) {
  grid[r] = [];
  for (var c = 0; c < 9; c++) {
    grid[r][c] = {
      row: r,
      col: c,
      subgrid: Math.floor(r/3)*3 + Math.floor(c/3),
      value: puzzle[r][c]
    };
  }
}

// Solve the puzzle
console.log('\nSolving puzzle...');
var result = solver.solve(grid, { allowBruteForce: true });

console.log('\nSolved puzzle:');
for (var r = 0; r < 9; r++) {
  var row = [];
  for (var c = 0; c < 9; c++) {
    row.push(grid[r][c].value);
  }
  console.log(row.join(' '));
}

console.log('\nFinished:');
console.log('Original puzzle:', puzzle.map(row => row.join(',')).join('\n'));
console.log('Changes were made:', result.moves > 0);
console.log('Puzzle solved by strategy:', !result.solved ? 'No (used brute force)' : 'Yes');
console.log('Number of moves made:', result.moves);
console.log('Number of iterations:', result.iterations);
console.log('Strategies used:', result.strategiesUsed.join(', '));
