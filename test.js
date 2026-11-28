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

const getRectDimension = function () {
    const minLength = 3;
    const maxLength = 5;

    const dimension =
        minLength + Math.floor(Math.random() * (maxLength - minLength));

    return dimension % 2 === 0 ? dimension + 1 : dimension;
};

const getRoomDimensions = function () {
    return {
        width: getRectDimension(),
        height: getRectDimension(),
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
            dungeon[placement.y + y][placement.x + x] = 1;
        }
    }
};

const placeRooms = function (dungeon, attempts) {
    for (let i = 0; i < attempts; i++) {
        const room = getRoomDimensions();
        const placement = getPlacementCoordinates(dungeon, room);

        if (checkRoomOverlap(dungeon, room, placement)) {
            continue;
        }
        placeRoom(dungeon, room, placement);
    }
};

const getRandom = function (limit) {
    return Math.floor(Math.random() * limit);
};

const establishConnections = function (rooms) {
    const connections = [];
    const connectedRooms = [];
    const unconnectedRooms = [];

    for (let i = 0; i < rooms.length; i++) {
        unconnectedRooms.push(i);
    }

    connectedRooms.push(0);
    unconnectedRooms.splice(0, 1);

    while (unconnectedRooms.length !== 0) {
        const fromIdx = getRandom(connectedRooms.length);
        const from = connectedRooms[fromIdx];

        const toIdx = getRandom(unconnectedRooms.length);
        const to = unconnectedRooms[toIdx];

        unconnectedRooms.splice(toIdx, 1);
        connectedRooms.push(to);

        connections.push({ from, to });
    }

    return connections;
};

const main = function () {
    const dungeonDimensions = {
        width: 9,
        height: 9,
    };
    const attempts = 5;
    const dungeon = initializeDungeonMap(dungeonDimensions);
    const rooms = [
        { id: 0, width: 5, height: 5, x: 37, y: 19 },
        { id: 1, width: 5, height: 7, x: 11, y: 31 },
        { id: 2, width: 3, height: 5, x: 41, y: 43 },
        { id: 3, width: 9, height: 7, x: 39, y: 31 },
        { id: 4, width: 9, height: 7, x: 25, y: 21 },
        { id: 5, width: 7, height: 9, x: 13, y: 9 },
        { id: 6, width: 9, height: 5, x: 25, y: 9 },
        { id: 7, width: 3, height: 5, x: 1, y: 25 },
        { id: 8, width: 7, height: 3, x: 21, y: 5 },
        { id: 9, width: 7, height: 9, x: 27, y: 33 },
        { id: 10, width: 7, height: 9, x: 3, y: 1 },
        { id: 11, width: 5, height: 3, x: 15, y: 45 },
        { id: 12, width: 7, height: 7, x: 33, y: 43 },
        { id: 13, width: 3, height: 7, x: 35, y: 9 },
        { id: 14, width: 5, height: 7, x: 5, y: 11 },
        { id: 15, width: 5, height: 9, x: 13, y: 21 },
        { id: 16, width: 7, height: 3, x: 25, y: 43 },
        { id: 17, width: 7, height: 5, x: 3, y: 19 },
    ];

    const connections = establishConnections(rooms);
    console.log(connections);
    console.table(dungeon);
};

main();
