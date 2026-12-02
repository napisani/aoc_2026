const fs = require("node:fs");
function* genSeq() {
  const seq = "roygbv";
  while (true) {
    for (const x of seq) {
      yield x;
    }
  }
}

function countSteps(current, target) {
  const s = genSeq();
  while (current !== s.next().value) {}
  let steps = 0;
  do {
    steps += 1;
  } while (target !== s.next().value);
  return steps;
}
function furthestFromHere(current, list) {
  const [[furthest, _furthestSteps]] = list
    .map((x) => [x, countSteps(current, x)])
    .sort(([_targetA, stepsA], [_targetB, stepsB]) => stepsB - stepsA);

  return furthest;
}

function getSorter(list) {
  let current = genSeq().next();
  const uniq = Array.from(new Set(list));
  let furthestSeq = "";
  while (true) {
    const f = furthestFromHere(current.value, uniq);
    furthestSeq += f;
    current = { value: f };
    const fIdx = uniq.indexOf(f);
    uniq.splice(fIdx, 1);
    if (uniq.length === 0) {
      break;
    }
  }

  return function sortByLongestSeq(a, b) {
    const idxA = furthestSeq.indexOf(a);
    const idxB = furthestSeq.indexOf(b);
    return idxA - idxB;
  };
}

function toArray(str) {
  return str
    .split("")
    .map((x) => x.trim())
    .filter((x) => x !== "");
}
function main() {
  const isPart2 = true;
  let input = toArray(fs.readFileSync("./data/day02.txt", "utf8"));
  if (isPart2) {
    const sorter = getSorter(input);
    input = input.sort(sorter);
  }
  const gen = genSeq();
  gen.next();

  let total = 0;
  for (const target of input) {
    let steps = 0;
    while (true) {
      const next = gen.next().value;
      console.log(next + " " + target);
      steps += 1;
      if (next === target) {
        total += steps;
        break;
      }
    }
    console.log(steps);
  }
  console.log(total);
}

main();
