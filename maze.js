const initializeMaze = function (width, height) {
    const maze = [];

    for (let y = 0; y < height; y++) {
        const mazeRow = [];
        for (let x = 0; x < width; x++) {
            mazeRow.push(0);
        }
        maze.push(mazeRow);
    }

    return maze;
};

const getRandom = function (limit) {
    return Math.floor(Math.random() * limit);
};

const isCellWithinBounds = function (mazeGrid, row, col) {
    const mazeRow = mazeGrid.length;
    const mazeCol = mazeGrid[0].length;

    return row > 0 && col > 0 && row < mazeRow - 1 && col < mazeCol - 1;
};

const shuffle = function (array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
        const j = getRandom(i + 1);
        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
};

const carveMaze = function (mazeGrid, row, col, visited) {
    if (visited[row][col]) return;

    mazeGrid[row][col] = 1;
    visited[row][col] = 1;

    const directions = shuffle([
        { x: 0, y: -2 },
        { x: 0, y: 2 },
        { x: -2, y: 0 },
        { x: 2, y: 0 },
    ]);

    for (const { x, y } of directions) {
        const nextRow = row + y;
        const nextCol = col + x;

        if (!isCellWithinBounds(mazeGrid, nextRow, nextCol)) continue;
        if (visited[nextRow][nextCol]) continue;

        const wallRow = row + y / 2;
        const wallCol = col + x / 2;

        mazeGrid[wallRow][wallCol] = 1;

        carveMaze(mazeGrid, nextRow, nextCol, visited);
    }
};

const generateMaze = function ({ width, height }) {
    const mazeGrid = initializeMaze(width, height);
    const visited = initializeMaze(width, height);
    const startRow = 1;
    const startCol = 1;

    mazeGrid[startRow][startCol - 1] = 1;
    mazeGrid[height - 2][width - 1] = 1;

    carveMaze(mazeGrid, startRow, startCol, visited);

    return mazeGrid;
};

module.exports = {
    initializeMaze,
    carveMaze,
    getRandom,
    generateMaze,
};
