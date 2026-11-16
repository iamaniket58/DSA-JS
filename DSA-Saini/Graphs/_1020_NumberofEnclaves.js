/**
 * @param {number[][]} grid
 * @return {number}
 */

//Visited Array is not required
var numEnclaves = function (grid) {
    let m = grid.length;
    let n = grid[0].length;

    dfs = (row, col) => {
        grid[row][col] = 0;
        if (col > 0 && grid[row][col - 1] == 1) {
            dfs(row, col - 1);
        }
        if (col < n - 1 && grid[row][col + 1] == 1) {
            dfs(row, col + 1);
        }
        if (row > 0 && grid[row - 1][col] == 1) {
            dfs(row - 1, col);
        }
        if (row < m - 1 && grid[row + 1][col] == 1) {
            dfs(row + 1, col);
        }

    }
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (i == 0 || j == 0 || i == m - 1 || j == n - 1) {
                if (grid[i][j] == 1 ) {
                    dfs(i, j);
                }
            }
        }
    }

    let count = 0;
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] == 1) count++;
        }
    }
    return count;
};

var numEnclaves = function (grid) {
    let m = grid.length;
    let n = grid[0].length;
    let visited = new Set();

    dfs = (row, col) => {
        visited.add(row + "," + col);
        grid[row][col] = 0;
        if (col > 0 && grid[row][col - 1] == 1) {
            dfs(row, col - 1);
        }
        if (col < n - 1 && grid[row][col + 1] == 1) {
            dfs(row, col + 1);
        }
        if (row > 0 && grid[row - 1][col] == 1) {
            dfs(row - 1, col);
        }
        if (row < m - 1 && grid[row + 1][col] == 1) {
            dfs(row + 1, col);
        }

    }
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (i == 0 || j == 0 || i == m - 1 || j == n - 1) {
                if (grid[i][j] == 1 && !visited.has(i + "," + j)) {
                    dfs(i, j);
                }
            }
        }
    }

    let count = 0;
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] == 1) count++;
        }
    }
    return count;
};