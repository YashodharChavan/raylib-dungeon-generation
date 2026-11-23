const screen = {
    width: 500,
    height: 500,
};

const room = {
    maxWidth: 100,
    maxHeight: 100,
};

const getRandom = function (limit) {
    return Math.floor(Math.random() * limit);
};

const generateRandomRect = function (screen, room) {
    const rectWidth = getRandom(room.maxWidth);
    const rectHeight = getRandom(room.maxHeight);

    return {
        x: getRandom(screen.width - rectWidth),
        y: getRandom(screen.height - rectHeight),
        width: rectWidth,
        height: rectHeight,
    };
};

const findPath = function (screen, { width, height, path }, dest, x, y) {
    if (!isWithinBounds(screen, { x, y })) return false;
    if (g.detectCollision({ x, y, width, height }, dest, 0)) return true;

    path.push({ x, y });
    const directions = [
        { x: 0, y: -1 },
        { x: 0, y: 1 },
        { x: -1, y: 0 },
        { x: 1, y: 0 },
    ];

    for (const direction of directions) {
        const nextX = direction.x * width + x;
        const nextY = direction.y * height + y;

        const result = findPath(
            screen,
            { width, height, path },
            dest,
            nextX,
            nextY,
        );
        if (result) {
            return true;
        }
        path.pop();
    }
    return false;
};


console.log(generateRandomRect(screen, room));
