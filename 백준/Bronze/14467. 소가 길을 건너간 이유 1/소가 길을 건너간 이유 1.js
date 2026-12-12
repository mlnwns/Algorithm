const lines = require('fs').readFileSync(0, 'utf8').trim().split('\n');

const lastPlaceByCow = {};
let crossings = 0;

for (const line of lines.slice(1)) {
  const [cow, currentPlace] = line.split(' ');
  const previousPlace = lastPlaceByCow[cow];

  if (previousPlace !== undefined && previousPlace !== currentPlace) {
    crossings++;
  }

  lastPlaceByCow[cow] = currentPlace;
}

console.log(crossings);