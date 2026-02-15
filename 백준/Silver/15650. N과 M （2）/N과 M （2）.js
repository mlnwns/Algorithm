const input = require("node:fs")
	.readFileSync(process.platform === "linux" ? "/dev/stdin" : "./input.txt")
	.toString()
	.trim()
	.split("\n");

const [n, m] = input[0].split(" ").map(Number);

const result = [];
const answer = [];

function dfs(depth, start) {
	if (m === depth) {
		answer.push(result.join(" "));
		return;
	}

	for (let i = start; i <= n; i++) {
		result.push(i);
		dfs(depth + 1, i + 1);
		result.pop();
	}
}

dfs(0, 1);
console.log(answer.join("\n"));
