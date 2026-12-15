const inputs = require('fs').readFileSync(0, 'utf8').trim().split("\n");

const N = inputs[0];
const extentions = {};

for(let i = 0; i < N; i++) {
    const [fileName, extensionName]= inputs[i+1].split(".");
    extentions[extensionName] = (extentions[extensionName] ?? 0) + 1;
}

const extensionNames = Object.keys(extentions).sort();
for (const name of extensionNames) {
    console.log(name, extentions[name]);
}