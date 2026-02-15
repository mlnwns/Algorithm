const input = require("node:fs")
	.readFileSync(process.platform === "linux" ? "/dev/stdin" : "./input.txt")
	.toString()
	.trim()
	.split(" ")
	.map(Number);

const [N, M] = input;

const result = [];
const answer = [];

function dfs(depth, start) {
	if (depth === M) {
		answer.push(result.join(" "));
		return;
	}

	for (let i = start; i <= N; i++) {
		result.push(i);
		dfs(depth + 1, i);
		result.pop();
	}
}

dfs(0, 1);

console.log(answer.join("\n"));
