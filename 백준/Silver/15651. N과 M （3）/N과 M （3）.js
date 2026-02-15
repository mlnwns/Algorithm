const input = require("node:fs")
	.readFileSync(process.platform === "linux" ? "/dev/stdin" : "./input.txt")
	.toString()
	.trim()
	.split("\n");

const [n, m] = input[0].split(" ").map(Number);

const result = [];
const answer = [];

function dfs(depth) {
	if (m === depth) {
		answer.push(result.join(" "));
		return;
	}

	for (let i = 1; i <= n; i++) {
		result.push(i);
		dfs(depth + 1, i + 1);
		result.pop();
	}
}

dfs(0);
console.log(answer.join("\n"));
