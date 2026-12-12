const input = require('fs').readFileSync(0, 'utf8').trim().toUpperCase();

const counts = {};
for (const letter of input) {
    counts[letter] = (counts[letter] ?? 0) + 1;
}

const max = Math.max(...Object.values(counts));
const winners = Object.keys(counts).filter((letter) => counts[letter] === max);
                      
console.log(winners.length === 1 ? winners.join("") : "?");





