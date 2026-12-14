var verifyGrid = require('./verifyGrid');
var printGrid = require('./printGrid');
var _ = require('lodash');

var diff = require('./diff');
var cleanupGridPossibilities = require('./cleanup');
var solver = require('./solver');

function createGrid(){
  var i = 0, j = 0, k = 0, id = 0, grid = [];

  for(i = 0; i < 9; i++){
    grid[i] = [];

    if (i % 3 == 0)
      k = i;

    for(j = 0; j < 9; j++){

      if (j % 3 == 0)
        k++;

      grid[i].push({ 
        id : id++,
        row : i,
        col : j,
        subgrid : k,
        value : 0,
        possibleValues : [1, 2, 3, 4, 5, 6, 7, 8, 9],
        possibleValueOccurrences : {},
        _trueValue: -1
      });
    } 

    k = k - 3;
  }

  return grid;
}

function inputValues(grid, input, solved){
  if(!Array.isArray(input) || input.length !== 9){
    throw new Error('Input must be a 9x9 array');
  }
  
  for(var i = 0; i < 9; i++){
    if(!Array.isArray(input[i]) || input[i].length !== 9){
      throw new Error('Input must be a 9x9 array');
    }
    
    for(var j = 0; j < 9; j++){
      var val = input[i][j];
      if(typeof val !== 'number' || val < 0 || val > 9){
        throw new Error('Input values must be numbers between 0 and 9');
      }
      
      grid[i][j].value = val;
      grid[i][j]._trueValue = solved && solved.length ? solved[i][j] : 0;
    }
  }
  
  return grid;
}

var options = {
  value: true,
  possibilities: false,
  subgrid: false,
  col: false,
  row: false
};

function solve(grid){
  console.log('\n----------------------------------------\n');
  console.log('Solving puzzle...');
  console.log(printGrid(grid, options));

  var result = solver.solve(grid);
  
  if (result.solved) {
    console.log('... Solved!');
    return result.grid;
  } else {
    console.log('... Failed to solve');
    return grid;
  }
}

function readyToVerify(grid){
  var array = [].concat.apply([], grid);
  return array.filter(item => item.value == 0).length == 0; 
}

module.exports = {
  solve: solve,
  printGrid: printGrid,
  createGrid: createGrid,
  inputValues: inputValues,
  
  // Export solver utilities
  solver: solver
}
