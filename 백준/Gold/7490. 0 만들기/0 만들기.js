const input = require("node:fs")
	.readFileSync(process.platform === "linux" ? "/dev/stdin" : "./input.txt")
	.toString()
	.trim()
	.split("\n");

const T = Number(input[0]);
let idx = 1;
let answer = "";

function dfs(n, depth, str) {
	if (depth === n) {
		const expression = str.replace(/ /g, "");
		if (eval(expression) === 0) {
			answer += str + "\n";
		}
		return;
	}

	dfs(n, depth + 1, str + " " + (depth + 1));
	dfs(n, depth + 1, str + "+" + (depth + 1));
	dfs(n, depth + 1, str + "-" + (depth + 1));
}

for (let t = 0; t < T; t++) {
	const n = Number(input[idx++]);
	dfs(n, 1, "1");
	answer += "\n";
}

console.log(answer);
