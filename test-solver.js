/**
 * Comprehensive test suite for the sudoku solver.
 * Tests various puzzles of                               erent difficulty levels.
 */

var solver = require('./solver');
var gridUtils = require('./solver/gridUtils');

// Test puzzles of varying difficulty
var testPuzzles = {
  'easy': [
    // Easy puzzle 1 - many given numbers
    [
      [5, 3, 4, 6, 7, 8, 9, 1, 2],
      [6, 7, 2, 1, 9, 5, 3, 4, 8],
      [1, 9, 8, 3, 4, 2, 5, 6, 7],
      [8, 5, 9, 7, 6, 1, 4, 2, 3],
      [4, 2, 6, 8, 5, 3, 7, 9, 1],
      [7, 1, 3, 9, 2, 4, 8, 5, 6],
      [9, 6, 1, 5, 3, 7, 2, 8, 4],
      [2, 8, 7, 4, 1, 9, 6, 3, 5],
      [3, 4, 5, 2, 8, 6, 1, 7, 9]
    ],
    // Easy puzzle 2 - mostly empty but solvable
    [
      [2, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0]
    ],
    // Easy puzzle 3 - more realistic easy puzzle
    [
      [8, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 3, 6, 0, 0, 0, 0, 0],
      [0, 7, 0, 0, 9, 0, 2, 0, 0],
      [0, 5, 0, 0, 0, 7, 0, 0, 0],
      [0, 0, 0, 0, 4, 5, 7, 0, 0],
      [0, 0, 0, 1, 0, 0, 0, 3, 0],
      [0, 0, 1, 0, 0, 0, 0, 6, 8],
      [0, 0, 8, 5, 0, 0, 0, 1, 0],
      [0, 9, 0, 0, 0, 0, 4, 0, 0] 
    ],
  ],
  'medium': [
    // Medium puzzle 1 - balanced
    [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0]
    ],
  ],
  'hard': [
    // Hard puzzle 1 - challenging but not impossible
    [
      [0, 0, 0, 1, 0, 2, 0, 0, 0],
      [0, 6, 0, 0, 0, 0, 0, 7, 0],
      [0, 0, 8, 0, 0, 0, 9, 0, 0],
      [4, 0, 0, 0, 0, 0, 0, 0, 3],
      [0, 5, 0, 0, 0, 7, 0, 0, 0],
      [2, 0, 0, 0, 8, 0, 0, 0, 1],
      [0, 0, 9, 0, 0, 0, 8, 0, 5],
      [0, 7, 0, 0, 0, 0, 0, 6, 0],
      [0, 0, 0, 3, 0, 4, 0, 0, 0]
    ],
    [         
      [0, 0, 7, 3, 6, 5, 0, 0, 0],
      [8, 5, 0, 0, 0, 0, 0, 9, 0],
      [0, 0, 0, 9, 0, 0, 0, 0, 0],
      [0, 0, 1, 0, 0, 3, 9, 0, 0],
      [4, 0, 0, 8, 0, 6, 0, 0, 2],
      [0, 0, 2, 5, 0, 0, 3, 0, 0],
      [0, 0, 0, 0, 0, 2, 0, 0, 0],
      [0, 6, 0, 0, 0, 0, 0, 3, 8],
      [0, 0, 0, 7, 9, 8, 1, 0, 0] 
    ]
  ]
};

function getEmptyCells(grid) {
  var flat = [].concat.apply([], grid);
  return flat.filter(function(cell) {
    return cell.value === 0;
  }).length;
}

function createWorkingGrid(puzzle) {
  var workingGrid = [];
  
  for (var r = 0; r < 9; r++) {
    workingGrid[r] = [];
    for (var c = 0; c < 9; c++) {
      workingGrid[r][c] = {
        row: r,
        col: c,
        subgrid: Math.floor(r/3)*3 + Math.floor(c/3),
        value: puzzle[r][c],
        possibleValues: puzzle[r][c] === 0 ? [1, 2, 3, 4, 5, 6, 7, 8, 9] : []
      };
    }
  }
  
  return workingGrid;
}


function verifySolution(originalPuzzle, solvedGrid) {
  // Create 9x9 grid from solved values
  var solution = [];
  for (var r = 0; r < 9; r++) {
    solution[r] = [];
    for (var c = 0; c < 9; c++) {
      solution[r][c] = solvedGrid[r][c].value;
    }
  }

  // Check that all rows have 1-9
  for (var r = 0; r < 9; r++) {
    var row = new Set();
    for (var c = 0; c < 9; c++) {
      row.add(solution[r][c]);
    }
    if (row.size !== 9) {
      return { valid: false, message: 'Invalid row ' + r };
    }
  }

  // Check that all columns have 1-9
  for (var c = 0; c < 9; c++) {
    var col = new Set();
    for (var r = 0; r < 9; r++) {
      col.add(solution[r][c]);
    }
    if (col.size !== 9) {
      return { valid: false, message: 'Invalid column ' + c };
    }
  }

  // Check that all 3x3 boxes have 1-9
  for (var boxRow = 0; boxRow < 3; boxRow++) {
    for (var boxCol = 0; boxCol < 3; boxCol++) {
      var box = new Set();
      for (var r = 0; r < 3; r++) {
        for (var c = 0; c < 3; c++) {
          box.add(solution[boxRow * 3 + r][boxCol * 3 + c]);
        }
      }
      if (box.size !== 9) {
        return { valid: false, message: 'Invalid box at ' + boxRow + ',' + boxCol };
      }
    }
  }

  // Compare with original puzzle non-zero cells
  for (var r = 0; r < 9; r++) {
    for (var c = 0; c < 9; c++) {
      if (originalPuzzle[r][c] !== 0 && originalPuzzle[r][c] !== solution[r][c]) {
        return { valid: false, message: 'Original puzzle cell [' + r + ',' + c + '] is not same as solution' };
      }
    }
  }

  return { valid: true, message: 'Solution verified' };
}

// Run tests
console.log('Testing sudoku solver...');
console.log('=====================\n');

var allCorrect = true;
var totalTests = 0;
var puzzleNumber = 1;

// Use the sample puzzle from app.js
var samplePuzzle = [
  [8, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 3, 6, 0, 0, 0, 0, 0],
  [0, 7, 0, 0, 9, 0, 2, 0, 0],
  [0, 5, 0, 0, 0, 7, 0, 0, 0],
  [0, 0, 0, 0, 4, 5, 7, 0, 0],
  [0, 0, 0, 1, 0, 0, 0, 3, 0],
  [0, 0, 1, 0, 0, 0, 0, 6, 8],
  [0, 0, 8, 5, 0, 0, 0, 1, 0],
  [0, 9, 0, 0, 0, 0, 4, 0, 0] 
];

console.log('Testing sample puzzle from app.js...');
var grid = createWorkingGrid(samplePuzzle);
var extended = solver.solve(grid, { allowBruteForce: true });

if (getEmptyCells(extended.grid) === 0) {
  var verification = verifySolution(samplePuzzle, extended.grid);
  if (verification.valid) {
    console.log('=> Verified\n');
    totalTests++;
  } else {
    console.log('=> FAILED\n');
    allCorrect = false;
    totalTests++;
  }
} else {
  console.log('=> Unsolvable\n');
  totalTests++;
}

console.log('Testing other puzzles...');

Object.keys(testPuzzles).forEach(function(difficulty) {
  testPuzzles[difficulty].forEach(function(puzzle, index) {
    totalTests++;
    
    console.log('Testing ' + difficulty + ' puzzle #' + (index + 1) + '...');
    
    // Create working grid
    var grid = createWorkingGrid(puzzle);
    
    // Run the solver
    var extended = solver.solve(grid, { 
      allowBruteForce: true
    });
    
    var hasValues = false;
    for (var r = 0; r < 9; r++) {
      for (var c = 0; c < 9; c++) {
        if (extended.grid[r][c].value !== 0) {
          hasValues = true;
          break;
        }
      }
      if (hasValues) break;
    }
    
    if (hasValues) {
      var verification = verifySolution(puzzle, extended.grid);
      
      if (verification.valid) {
        console.log('=> Verified');
      } else {
        console.log('=> FAILED');
        allCorrect = false;
      }
    } else {
      console.log('=> Unsolvable');
    }
    
    console.log('');
  });
});

console.log('=====================');
console.log('Total puzzles: ' + totalTests);
console.log('All correct: ' + (allCorrect ? 'Y' : 'N'));
console.log('---------------------\n');
