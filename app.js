var gridFunctions = require('./functions');
var printGrid = require('./printGrid');

// var input = [         
//   [8, 0, 0, 0, 0, 0, 0, 0, 0],
//   [0, 0, 3, 6, 0, 0, 0, 0, 0],
//   [0, 7, 0, 0, 9, 0, 2, 0, 0],
//   [0, 5, 0, 0, 0, 7, 0, 0, 0],
//   [0, 0, 0, 0, 4, 5, 7, 0, 0],
//   [0, 0, 0, 1, 0, 0, 0, 3, 0],
//   [0, 0, 1, 0, 0, 0, 0, 6, 8],
//   [0, 0, 8, 5, 0, 0, 0, 1, 0],
//   [0, 9, 0, 0, 0, 0, 4, 0, 0] 
// ];    

var input = [
  [0, 0, 0, 1, 0, 2, 0, 0, 0],
  [0, 6, 0, 0, 0, 0, 0, 7, 0],
  [0, 0, 8, 0, 0, 0, 9, 0, 0],
  [4, 0, 0, 0, 0, 0, 0, 0, 3],
  [0, 5, 0, 0, 0, 7, 0, 0, 0],
  [2, 0, 0, 0, 8, 0, 0, 0, 1],
  [0, 0, 9, 0, 0, 0, 8, 0, 5],
  [0, 7, 0, 0, 0, 0, 0, 6, 0],
  [0, 0, 0, 3, 0, 4, 0, 0, 0]
];

console.log('========================================');
console.log('       SUDOKU SOLVER');
console.log('========================================\n');

// Create and display the initial puzzle
var grid = gridFunctions.createGrid();
grid = gridFunctions.inputValues(grid, input, null);

console.log('Initial puzzle:');
console.log(printGrid(grid, { value: true, possibilities: false }));

// Show candidate analysis
var solver = gridFunctions.solver;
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

solver.initializeCandidates(workingGrid);

console.log('\nCandidate counts per cell:');
for (var r = 0; r < 9; r++) {
  var row = '';
  for (var c = 0; c < 9; c++) {
    var cell = workingGrid[r][c];
    var count = cell.possibleValues ? cell.possibleValues.length : 0;
    row += (count > 0 ? count : '0') + ' ';
  }
  console.log(row);
}

// Analyze what strategies can be applied
var nakedSingles = 0;
var hiddenSingles = 0;

for (var r = 0; r < 9; r++) {
  for (var c = 0; c < 9; c++) {
    var cell = workingGrid[r][c];
    if (cell.value === 0 && cell.possibleValues && cell.possibleValues.length === 1) {
      nakedSingles++;
    }
  }
}

// Check for hidden singles in rows
for (var r = 0; r < 9; r++) {
  for (var v = 1; v <= 9; v++) {
    var count = 0;
    for (var c = 0; c < 9; c++) {
      var cell = workingGrid[r][c];
      if (cell.value === 0 && cell.possibleValues && cell.possibleValues.indexOf(v) > -1) {
        count++;
      }
    }
    if (count === 1) {
      hiddenSingles++;
    }
  }
}

console.log('\nStrategy analysis:');
console.log('  Naked singles: ' + nakedSingles);
console.log('  Hidden singles: ' + hiddenSingles);

if (nakedSingles === 0 && hiddenSingles === 0) {
  console.log('  No basic moves available. This puzzle requires more advanced strategy!');
}

// Solve with incremental output
console.log('\nStarting to solve...\n');

var step = 0;
var maxSteps = 100;
var totalPlaced = 0;

// Phase 1: Constraint propagation
console.log('--- Phase 1: Constraint Propagation ---\n');

var pass = 0;
var hasProgress = true;

while (hasProgress && pass < maxSteps) {
  hasProgress = false;
  pass++;
  step++;
  
  console.log('Pass ' + pass + ':');
  
  // Try naked singles
  var nakedMoved = solver.nakedSingle(workingGrid);
  if (nakedMoved) {
    hasProgress = true;
    totalPlaced++;
    console.log('  Applied naked singles');
    console.log(printGrid(workingGrid, { value: true, possibilities: false }));
  }
  
  // Try hidden singles
  var hiddenMoved = solver.hiddenSingle(workingGrid);
  if (hiddenMoved) {
    hasProgress = true;
    totalPlaced++;
    console.log('  Applied hidden singles');
    console.log(printGrid(workingGrid, { value: true, possibilities: false }));
  }
  
  if (!hasProgress) {
    console.log('  No more progress with basic strategies');
  }
}

// Phase 2: Check if solved
if (solver.isSolved(workingGrid)) {
  console.log('\n=== PUZZLE SOLVED! ===\n');
  console.log('Final solution:');
  console.log(printGrid(workingGrid, { value: true, possibilities: false }));
  console.log('\nPlaced ' + totalPlaced + ' values using constraint propagation');
} else {
  // Phase 3: Fall back to brute force
  console.log('\n--- Phase 2: Backtracking ---\n');
  console.log('Constraint propagation exhausted, switching to brute force...');
  console.log('This tries each possible value and backtracks when it hits a dead end.\n');
  
  if (solver.bruteForce(workingGrid)) {
    console.log('=== PUZZLE SOLVED! ===\n');
    console.log('Final solution:');
    console.log(printGrid(workingGrid, { value: true, possibilities: false }));
    console.log('\nPlaced ' + totalPlaced + ' values using constraint propagation');
    console.log('Then used backtracking to complete the puzzle');
  } else {
    console.log('Sorry, the puzzle cannot be solved!');
  }
}

console.log('\n========================================');
console.log('Solving complete');
console.log('========================================');
