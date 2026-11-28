const r = require("raylib");
const dungeon = require("./dungeon");

const getScreenSize = function (config) {
    const { dungeonGrid, cellSize } = config;
    const dungeonWidth = dungeonGrid[0].length;
    const dungeonHeight = dungeonGrid.length;

    return {
        width: dungeonWidth * cellSize,
        height: dungeonHeight * cellSize,
    };
};

function setup() {
    const world = {
        screen: {},
        grid: {
            width: 51,
            height: 51,
        },
        config: {
            cellSize: 10,
            palette: {
                0: r.BLACK,
                1: r.WHITE,
                2: r.RED,
            },
            attempts: 50,
            roomDimensions: {
                min: 3,
                max: 9,
            },
        },
    };

    world.config.dungeonGrid = dungeon.generateDungeon(
        world.grid,
        world.config,
    );

    world.screen = getScreenSize(world.config);

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(world.screen.width, world.screen.height, "DUNGEON GENERATION");
    r.SetTargetFPS(60);

    return world;
}

const isRunning = function () {
    return !r.WindowShouldClose();
};

function drawDungeon(config) {
    const { cellSize, palette, dungeonGrid } = config;
    const dungeonWidth = dungeonGrid[0].length;
    const dungeonHeight = dungeonGrid.length;

    for (let y = 0; y < dungeonHeight; y++) {
        for (let x = 0; x < dungeonWidth; x++) {
            const posX = x * cellSize;
            const posY = y * cellSize;
            const color = palette[dungeonGrid[y][x]];

            r.DrawRectangle(posX, posY, cellSize, cellSize, color);
        }
    }
}

const draw = function (world) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    drawDungeon(world.config);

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
