# Usage Examples

## Generating HTML from a Grid

```javascript
var printGrid = require('./printGrid');
var gridFunctions = require('./functions');

// Create and populate a grid
var input = [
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

var grid = gridFunctions.createGrid();
gridFunctions.inputValues(grid, input, null);

// Generate HTML
var html = printGrid.toHtml(grid);

// Write to file
require('fs').writeFileSync('puzzle.html', html);
```

## Available Functions

### `printGrid(grid, options)`
Returns a text representation of the grid.

**Options:**
- `value`: Show values (default: true)
- `possibilities`: Show possible values (default: true)
- `subgrid`: Show subgrid index (default: false)
- `col`: Show column index (default: false)
- `row`: Show row index (default: false)

### `printGrid.toHtml(grid)`
Returns a complete HTML page with a styled grid visualization.

**Features:**
- Centered on page
- 50x50px cells
- Black borders separating cells
- Thicker borders (3px) every three cells to show 3x3 subgrids
- Light gray background
- Bold numbers