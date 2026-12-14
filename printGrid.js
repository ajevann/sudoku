function printGrid(grid, options){
  var i, j, output = '';

  options = options || {
    value: true,
    possibilities: true,
    subgrid: false,
    col: false,
    row: false
  };

  if(grid.length == 0){
    return;
  }

  for(i = 0; i < 9; i++){
    output += '| ';

    for(j = 0; j < 9; j++){

      if(grid[i][j].value == 0){
        if(options.possibilities &&  grid[i][j].possibleValues.length){
          output += '(' + grid[i][j].possibleValues + ')';
        } else {
          output += ' ';
        }
      } else {
        output += grid[i][j].value;
      }

      if(options.subgrid){
        output += '[' + grid[i][j].subgrid + ']';
      }
      
      if(options.row){
        output += '[' + grid[i][j].row + ']';
      }
      
      if(options.col){
        output += '[' + grid[i][j].col + ']';
      }

      output += ' | ';
    }

    output += '\n';
  }

  return output;
}

function toHtml(grid){
  var html = '<!DOCTYPE html>\n<html>\n<head>\n<title>Sudoku</title>\n';
  html += '<style>\n';
  html += 'body {\n';
  html += '  display: flex;\n';
  html += '  justify-content: center;\n';
  html += '  align-items: center;\n';
  html += '  height: 100vh;\n';
  html += '  margin: 0;\n';
  html += '  background-color: #f0f0f0;\n';
  html += '  font-family: Arial, sans-serif;\n';
  html += '}\n';
  html += 'table {\n';
  html += '  border-collapse: collapse;\n';
  html += '  font-size: 24px;\n';
  html += '  font-weight: bold;\n';
  html += '}\n';
  html += 'td {\n';
  html += '  width: 50px;\n';
  html += '  height: 50px;\n';
  html += '  text-align: center;\n';
  html += '  vertical-align: middle;\n';
  html += '  border: 1px solid #000;\n';
  html += '}\n';
  html += 'td:nth-child(3n) {\n';
  html += '  border-right: 3px solid #000;\n';
  html += '}\n';
  html += 'tr:nth-child(3n) {\n';
  html += '  border-bottom: 3px solid #000;\n';
  html += '}\n';
  html += 'td:first-child {\n';
  html += '  border-left: 3px solid #000;\n';
  html += '}\n';
  html += 'tr:first-child {\n';
  html += '  border-top: 3px solid #000;\n';
  html += '}\n';
  html += '</style>\n';
  html += '</head>\n<body>\n';
  html += '<table>\n';

  for(var i = 0; i < 9; i++){
    html += '  <tr>\n';
    for(var j = 0; j < 9; j++){
      var value = grid[i][j].value;
      var display = value === 0 ? '&nbsp;' : value;
      html += '    <td>' + display + '</td>\n';
    }
    html += '  </tr>\n';
  }

  html += '</table>\n';
  html += '</body>\n</html>';

  return html;
}

module.exports = printGrid;
module.exports.toHtml = toHtml;