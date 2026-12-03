const fs = require("node:fs");

Array.prototype.cleanInputList = function () {
  return this.map((x) => x.trim()).filter((x) => x !== "");
};

function makePoint(y, x) {
  return { y, x };
}

function safeGet(grid, y, x) {
  if (x === null || y === null) {
    return null;
  }

  const line = grid[y];
  if (line) {
    return line[x] ?? null;
  }

  return null;
}

function getOtherSquarePoints(pt1, offsetY, offsetX) {
  const pt2 = {
    y: pt1.y + offsetY,
    x: pt1.x + offsetX,
  };

  const dx = pt2.x - pt1.x;
  const dy = pt2.y - pt1.y;

  const nx = -dy;
  const ny = dx;

  const pt3 = makePoint(pt1.y + ny, pt1.x + nx);
  const pt4 = makePoint(pt2.y + ny, pt2.x + nx);

  return [pt1, pt2, pt3, pt4];
}

function getSquareTreeIdentity(grid, pt1, offsetY, offsetX) {
  const identity = getOtherSquarePoints(pt1, offsetY, offsetX);
  const ptSet = identity.reduce((acc, next) => {
    acc.add(JSON.stringify(next));
    return acc;
  }, new Set());

  if (ptSet.size !== 4) {
    return null;
  }

  const points = identity.map(({ y, x }) => safeGet(grid, y, x));
  const isSquare = points.every((x) => x === "#");
  if (!isSquare) {
    return null;
  }
  return identity.sort((a, b) => a.y - b.y || a.x - b.x);
}

function countTreeSquares(grid) {
  const identitySet = new Set();
  for (const [lineIdx, line] of grid.entries()) {
    for (const [spotIdx, spot] of line.entries()) {
      if (spot !== "#") {
        continue;
      }
      const distFromEndX = line.length - spotIdx;
      const distFromEndY = grid.length - lineIdx;
      for (let offsetY = 0; offsetY < distFromEndY; offsetY += 1) {
        for (let offsetX = 0; offsetX < distFromEndX; offsetX += 1) {
          const pt1 = makePoint(lineIdx, spotIdx);
          const identity = getSquareTreeIdentity(grid, pt1, offsetY, offsetX);
          if (identity) {
            identitySet.add(JSON.stringify(identity));
          }
        }
      }
    }
  }

  return identitySet.size;
}

function main() {
  const mapInput = fs
    .readFileSync("./data/day03.txt", "utf8")
    .split("\n")
    .cleanInputList()
    .map((x) => x.split("").cleanInputList());

  console.log(countTreeSquares(mapInput));
}

main();
