const r = require("raylib");
const g = require("./geometry");
const setup = function () {
    const world = {
        screen: {
            width: 600,
            height: 500,
        },
        room: {
            minWidth: 40,
            maxWidth: 100,
            minHeight: 40,
            maxHeight: 100,
        },
        config: {
            attempts: 100,
        },
    };

    world.config.rooms = initializeRandomRects(world);

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.screen.width, world.screen.height, "TITLE");
    r.SetTargetFPS(5);

    return world;
};

const isRunning = function () {
    return !r.WindowShouldClose();
};

const generateRandomRect = function ({ screen, room }) {
    const rectWidth = g.getRandom(room.minWidth, room.maxWidth);
    const rectHeight = g.getRandom(room.minHeight, room.maxHeight);

    return {
        x: g.getRandom(0, screen.width - rectWidth),
        y: g.getRandom(0, screen.height - rectHeight),
        width: rectWidth,
        height: rectHeight,
    };
};

const isCollidingWithExisting = function (randomRect, randomRects) {
    for (const rect of randomRects) {
        if (g.detectCollision(randomRect, rect)) return true;
    }
    return false;
};

const initializeRandomRects = function ({ screen, room, config }) {
    const { attempts } = config;
    const randomRects = [];

    for (let i = 0; i < attempts; i++) {
        const randomRect = generateRandomRect({ screen, room });
        if (isCollidingWithExisting(randomRect, randomRects)) {
            continue;
        }
        randomRects.push(randomRect);
    }
    return randomRects;
};

const drawRooms = function ({ config }) {
    for (const room of config.rooms) {
        r.DrawRectangleRec(room, r.RED);
    }
};

const draw = function (world) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    drawRooms(world);

    r.EndDrawing();
};

const update = function (world) {};

const tearDown = function () {
    r.CloseWindow();
};

module.exports = {
    setup,
    isRunning,
    draw,
    update,
    tearDown,
};
