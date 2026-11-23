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

console.log(generateRandomRect(screen, room));
