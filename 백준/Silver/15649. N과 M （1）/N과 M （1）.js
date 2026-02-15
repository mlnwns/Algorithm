const input = require("node:fs")
	.readFileSync(process.platform === "linux" ? "/dev/stdin" : "./input.txt")
	.toString()
	.trim()
	.split(" ")
	.map(Number);

const [N, M] = input;

const visited = Array(N + 1).fill(false);
const result = [];
const answer = [];

function dfs(depth) {
	if (depth === M) {
		answer.push(result.join(" "));
		return;
	}

	for (let i = 1; i <= N; i++) {
		if (!visited[i]) {
			visited[i] = true;
			result.push(i);

			dfs(depth + 1);

			result.pop();
			visited[i] = false;
		}
	}
}

dfs(0);
console.log(answer.join("\n"));
