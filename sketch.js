const r = require("raylib");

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
    };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.screen.width, world.screen.height, "TITLE");
    r.SetTargetFPS(5);

    return world;
};

const isRunning = function () {
    return !r.WindowShouldClose();
};

const getRandom = function (start, limit) {
    return start + Math.floor(Math.random() * (limit - start));
};

const generateRandomRect = function (screen, room) {
    const rectWidth = getRandom(room.minWidth, room.maxWidth);
    const rectHeight = getRandom(room.minHeight, room.maxHeight);

    return {
        x: getRandom(0, screen.width - rectWidth),
        y: getRandom(0, screen.height - rectHeight),
        width: rectWidth,
        height: rectHeight,
    };
};

const draw = function (world) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);
    const rect = generateRandomRect(world.screen, world.room);

    r.DrawRectangleRec(rect, r.RED);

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
