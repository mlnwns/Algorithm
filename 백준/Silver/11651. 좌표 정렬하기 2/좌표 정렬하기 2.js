const input = require("node:fs")
  .readFileSync(process.platform === "linux" ? "/dev/stdin" : "./input.txt")
  .toString()
  .trim()
  .split("\n");

const N = Number(input[0]);

const points = [];

for (let i = 1; i <= N; i++) {
  const [x, y] = input[i].split(" ").map(Number);
  points.push([x, y]);
}

points.sort((a, b) => {
  if (a[1] === b[1]) {
    return a[0] - b[0];
  }
  return a[1] - b[1];
});

let answer = "";

for (let i = 0; i < N; i++) {
  answer += points[i][0] + " " + points[i][1] + "\n";
}

console.log(answer);