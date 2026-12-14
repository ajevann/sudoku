# Sudoku Solver

A constraint-based Sudoku solver that uses elimination and backtracking strategies to solve puzzles of varying difficulty.

## Installation

```bash
npm install
```

## Usage

Run the solver with the example puzzle:

```bash
node app.js
```

The solver will display:
- The initial puzzle
- Candidate counts for each empty cell
- Strategy analysis (naked singles, hidden singles available)
- Step-by-step solving process
- The final solution

## Project Structure

- `app.js` - Main entry point with example puzzle and interactive output
- `solver/` - Core solving algorithm
  - `solver.js` - Main solver implementation with constraint propagation and backtracking
  - `gridUtils.js` - Grid utility functions (getting units, peers, candidates)
  - `index.js` - Module exports
- `functions.js` - Grid creation, input validation, and solver interface
- `cleanup.js` - Grid cleanup and possibility elimination utilities
- `verifyGrid.js` - Validates completed grids against Sudoku rules
- `printGrid.js` - Pretty-prints the grid in text or HTML format
- `diff.js` - Tracks changes between grid iterations
- `test-solver.js` - Comprehensive test suite for the solver

## How It Works

The solver uses a two-phase approach to solve Sudoku puzzles:

### Phase 1: Constraint Propagation

The solver first attempts to solve the puzzle using basic constraint propagation techniques:

1. **Candidate Tracking**: Each empty cell maintains a list of possible values (candidates) based on the constraints from its row, column, and subgrid.

2. **Naked Singles**: When a cell has only one possible value remaining, that value is assigned to the cell. This is the simplest deduction - if only one number can fit in a cell, it must be that number.

3. **Hidden Singles**: When a value can only go in one position within a row, column, or subgrid, that value is placed in that position. This is slightly more advanced - it looks at where a value *must* go within each unit.

The solver repeatedly applies these techniques until no more progress can be made.

### Phase 2: Backtracking

If constraint propagation cannot solve the puzzle completely, the solver falls back to a systematic backtracking algorithm:

1. **Try Each Possibility**: For each empty cell, try each possible value
2. **Propagate Constraints**: After placing a value, update the candidate lists for affected cells
3. **Recursive Search**: Continue solving with the new constraint
4. **Backtrack on Failure**: If a contradiction is reached, backtrack and try the next possibility

This approach is guaranteed to find the solution for any valid Sudoku puzzle, though it may take longer for very difficult puzzles.

## Solving Strategies Explained

### Naked Single

A naked single occurs when a cell has only one candidate value remaining. For example, if all values except 5 have been eliminated from a cell's candidate list, then 5 must be the value.

**Detection**: Check each empty cell's candidate list. If it contains exactly one value, that value can be assigned.

### Hidden Single

A hidden single occurs when a value can only be placed in one position within a row, column, or subgrid, even if that position has multiple candidates. For example, if within a row, the value 7 can only fit in one cell (because all other cells in that row already contain 7 or cannot accommodate 7), then 7 must go in that cell.

**Detection**: For each value 1-9, check each unit (row, column, subgrid) to see if that value can only go in one position. If so, place it there.

### Why Basic Strategies Aren't Always Enough

Some hard Sudoku puzzles require more advanced techniques like:
- **Pointing pairs/triples**: When a candidate in a subgrid is locked to one row or column
- **Naked pairs/triples**: When two or three cells in a unit share the same candidates
- **X-Wing, Swordfish, XY-Wing**: Advanced elimination patterns

For puzzles that cannot be solved with basic techniques, the solver uses backtracking as a fallback, which is guaranteed to work for any valid puzzle.

## Dependencies

- lodash ^4.17.21
