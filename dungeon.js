const initializeDungeonMap = function ({ width, height }) {
    const dungeon = [];

    for (let y = 0; y < height; y++) {
        const dungeonRow = [];
        for (let x = 0; x < width; x++) {
            dungeonRow.push(0);
        }
        dungeon.push(dungeonRow);
    }

    return dungeon;
};

const getRectDimension = function (roomDimensions) {
    const { min, max } = roomDimensions;

    const dimension = min + Math.floor(Math.random() * (max - min));

    return dimension % 2 === 0 ? dimension + 1 : dimension;
};

const getRoomDimensions = function (dimension) {
    return {
        width: getRectDimension(dimension),
        height: getRectDimension(dimension),
    };
};

const getPlacementCoordinate = function (dungeonDimension, roomDimension) {
    const coordinate =
        1 + Math.floor(Math.random() * (dungeonDimension - roomDimension));
    return coordinate % 2 === 0 ? coordinate - 1 : coordinate;
};

const getPlacementCoordinates = function (dungeon, room) {
    const dungeonWidth = dungeon[0].length;
    const dungeonHeight = dungeon.length;

    return {
        x: getPlacementCoordinate(dungeonWidth, room.width),
        y: getPlacementCoordinate(dungeonHeight, room.height),
    };
};

const checkRoomOverlap = function (dungeon, room, placement) {
    for (let y = 0; y < room.height; y++) {
        for (let x = 0; x < room.width; x++) {
            if (dungeon[placement.y + y][placement.x + x]) return true;
        }
    }
    return false;
};

const placeRoom = function (dungeon, room, placement) {
    for (let y = 0; y < room.height; y++) {
        for (let x = 0; x < room.width; x++) {
            dungeon[placement.y + y][placement.x + x] = 2;
        }
    }
};

const placeRooms = function (dungeon, roomDimensions, attempts) {
    for (let i = 0; i < attempts; i++) {
        const room = getRoomDimensions(roomDimensions);
        const placement = getPlacementCoordinates(dungeon, room);

        if (checkRoomOverlap(dungeon, room, placement)) {
            continue;
        }
        placeRoom(dungeon, room, placement);
    }
};

const isCellWithinBounds = function (mazeGrid, row, col) {
    const mazeRow = mazeGrid.length;
    const mazeCol = mazeGrid[0].length;

    return row > 0 && col > 0 && row < mazeRow - 1 && col < mazeCol - 1;
};

const getRandom = function (limit) {
    return Math.floor(Math.random() * limit);
};

const shuffle = function (array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
        const j = getRandom(i + 1);
        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
};

const carveCorridors = function (dungeon, row, col, visited) {
    if (visited[row][col]) return;

    dungeon[row][col] = 1;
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

        if (!isCellWithinBounds(dungeon, nextRow, nextCol)) continue;
        if (visited[nextRow][nextCol]) continue;
        if (dungeon[nextRow][nextCol]) continue;

        const wallRow = row + y / 2;
        const wallCol = col + x / 2;

        dungeon[wallRow][wallCol] = 1;

        carveCorridors(dungeon, nextRow, nextCol, visited);
    }
};

const generateCorridors = function (dungeon, dungeonDimension) {
    const visited = initializeDungeonMap(dungeonDimension);

    for (let startRow = 1; startRow < dungeon.length; startRow += 2) {
        for (let startCol = 1; startCol < dungeon[0].length; startCol += 2) {
            if (dungeon[startRow][startCol]) continue;
            carveCorridors(dungeon, startRow, startCol, visited);
        }
    }
};

const generateDungeon = function (dungeonDimension, config) {
    const { roomDimensions, attempts } = config;

    const dungeon = initializeDungeonMap(dungeonDimension);

    placeRooms(dungeon, roomDimensions, attempts);
    generateCorridors(dungeon, dungeonDimension);

    return dungeon;
};

const main = function () {
    const dungeonDimensions = {
        width: 9,
        height: 9,
    };
    const attempts = 5;
    const dungeon = initializeDungeonMap(dungeonDimensions);

    placeRooms(dungeon, attempts);

    console.table(dungeon);
};

module.exports = {
    generateDungeon,
    placeRooms,
};
