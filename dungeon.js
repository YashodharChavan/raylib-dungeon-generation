const WALL = 0;
const CORRIDOR = 1;
const ROOM = 2;

const initializeDungeonMap = function ({ width, height }) {
    const dungeon = [];

    for (let y = 0; y < height; y++) {
        const dungeonRow = [];
        for (let x = 0; x < width; x++) {
            dungeonRow.push(WALL);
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
            dungeon[placement.y + y][placement.x + x] = ROOM;
        }
    }
};

const placeRooms = function (dungeon, roomDimensions, attempts) {
    const rooms = [];
    let ids = 0;
    for (let i = 0; i < attempts; i++) {
        const room = getRoomDimensions(roomDimensions);
        const placement = getPlacementCoordinates(dungeon, room);

        if (checkRoomOverlap(dungeon, room, placement)) {
            continue;
        }
        rooms.push({ id: ids, ...room, ...placement });
        ids++;
        placeRoom(dungeon, room, placement);
    }

    return rooms;
};

const isCellWithinBounds = function (mazeGrid, row, col) {
    const mazeRow = mazeGrid.length;
    const mazeCol = mazeGrid[0].length;

    return row > 0 && col > 0 && row < mazeRow - 1 && col < mazeCol - 1;
};

const findRoom = function (rooms, row, col) {
    for (const room of rooms) {
        if (
            room.x <= col &&
            col < room.x + room.width &&
            room.y <= row &&
            row < room.y + room.height
        ) {
            return room.id;
        }
    }

    return -1;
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

const carveCorridors = function (
    dungeon,
    row,
    col,
    visited,
    rooms,
    connections,
) {
    if (visited[row][col]) return;

    dungeon[row][col] = CORRIDOR;
    visited[row][col] = CORRIDOR;

    const directions = shuffle([
        { x: 0, y: 2 },
        { x: 0, y: -2 },
        { x: 2, y: 0 },
        { x: -2, y: 0 },
    ]);

    for (const { x, y } of directions) {
        const nextRow = row + y;
        const nextCol = col + x;

        if (!isCellWithinBounds(dungeon, nextRow, nextCol)) continue;
        if (visited[nextRow][nextCol]) continue;

        const wallRow = row + y / 2;
        const wallCol = col + x / 2;

        if (dungeon[nextRow][nextCol]) {
            const roomId = findRoom(rooms, nextRow, nextCol);
            if (connections[roomId] || roomId === -1) continue;
            dungeon[wallRow][wallCol] = 1;
            connections[roomId] = true;
            continue;
        }
        dungeon[wallRow][wallCol] = 1;

        carveCorridors(dungeon, nextRow, nextCol, visited, rooms, connections);
    }
};

const generateCorridors = function (dungeon, dungeonDimension, rooms) {
    const visited = initializeDungeonMap(dungeonDimension);
    const connections = [];

    for (let i = 0; i < rooms.length; i++) {
        connections.push(false);
    }

    for (let startRow = 1; startRow < dungeon.length; startRow += 2) {
        for (let startCol = 1; startCol < dungeon[0].length; startCol += 2) {
            if (dungeon[startRow][startCol]) continue;
            carveCorridors(
                dungeon,
                startRow,
                startCol,
                visited,
                rooms,
                connections,
            );
        }
    }
};

const removeDeadEnds = function (dungeon) {
    const directions = [
        { x: 0, y: -1 },
        { x: 0, y: 1 },
        { x: -1, y: 0 },
        { x: 1, y: 0 },
    ];

    let removed;

    do {
        removed = false;

        for (let row = 1; row < dungeon.length - 1; row++) {
            for (let col = 1; col < dungeon[0].length - 1; col++) {
                if (dungeon[row][col] !== CORRIDOR) continue;

                let neighbors = 0;

                for (const { x, y } of directions) {
                    const nextRow = row + y;
                    const nextCol = col + x;

                    if (
                        dungeon[nextRow][nextCol] === CORRIDOR ||
                        dungeon[nextRow][nextCol] === ROOM
                    )
                        neighbors++;
                }

                if (neighbors <= 1) {
                    dungeon[row][col] = WALL;
                    removed = true;
                }
            }
        }
    } while (removed);

    return dungeon;
};

const generateDungeon = function ({ grid, config }) {
    const { roomDimensions, attempts } = config;

    const dungeon = initializeDungeonMap(grid);
    const rooms = placeRooms(dungeon, roomDimensions, attempts);

    generateCorridors(dungeon, grid, rooms);
    removeDeadEnds(dungeon);

    return dungeon;
};

module.exports = {
    generateDungeon,
    placeRooms,
};
