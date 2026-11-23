const square = function (x) {
    return x * x;
};

const cartesianDistance = function (x1, y1, x2, y2) {
    return (square(x2 - x1) + square(y2 - y1)) ** 0.5;
};

const getCenterOffset = function (parentDimension, childDimension) {
    return (parentDimension - childDimension) / 2;
};

const toRadians = function (degrees) {
    return (degrees * Math.PI) / 180;
};

const toDegrees = function (radians) {
    return (radians * 180) / Math.PI;
};

const getXOnCircle = function (originX, radius, theta) {
    return originX + radius * Math.cos(toRadians(theta));
};

const getYOnCircle = function (originY, radius, theta) {
    return originY + radius * Math.sin(toRadians(theta));
};

const getRandom = function (start, limit) {
    return start + Math.floor(Math.random() * (limit - start));
};

const detectCollision = function (rect1, rect2, padding = 20) {
    const r1 = {
        left: rect1.x,
        right: rect1.x + rect1.width,
        top: rect1.y,
        bottom: rect1.y + rect1.height,
    };

    const r2 = {
        left: rect2.x - padding,
        right: rect2.x + rect2.width + padding,
        top: rect2.y - padding,
        bottom: rect2.y + rect2.height + padding,
    };

    return (
        r1.left <= r2.right &&
        r1.top <= r2.bottom &&
        r1.bottom >= r2.top &&
        r1.right >= r2.left
    );
};

module.exports = {
    cartesianDistance,
    getCenterOffset,
    getXOnCircle,
    getYOnCircle,
    toRadians,
    toDegrees,
    getRandom,
    detectCollision,
};
