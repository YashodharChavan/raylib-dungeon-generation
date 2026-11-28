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
            dungeon[placement.y + y][placement.x + x] = 1;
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

const generateDungeon = function (dungeonDimension, config) {
    const { roomDimensions, attempts } = config;

    const dungeon = initializeDungeonMap(dungeonDimension);
    placeRooms(dungeon, roomDimensions, attempts);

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
