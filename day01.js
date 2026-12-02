const fs = require('node:fs');
function main(){
  const isMostCommon = false

  const orderedEntries = Object.entries(fs.readFileSync("./data/day01.txt", "utf8")
  .split("\n")
  .filter(x => x.trim() !== "")
  .map(x => Number(x))
  .reduce((acc, next)=> {
    if (acc[next]){
      acc[next]++
      return acc
    }
    acc[next] = 1
    return acc
    
  }, {}))
  .sort(([_a,a], [_b,b])=> isMostCommon ? b - a : a -b)

  const top3 = orderedEntries.splice(0, 3).map(([num, _count]) => num)

  
  console.log(top3);
  const product = top3.reduce((acc, next) => acc = acc * next, 1)
  console.log(product)



}

main();
