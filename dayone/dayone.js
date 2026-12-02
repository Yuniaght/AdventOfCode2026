import fs from 'node:fs';

const input = fs.readFileSync('./dayone/input.txt', 'utf8').trim();
const lines = input.split('\n');

const count = {}

lines.forEach(x => {count[x] = (count[x] || 0) + 1})

const countSorted = Object.entries(count).sort((a, b) => b[1] - a[1]);

// Find the top three
const topThree = countSorted.slice(0, 3).map(entry => parseInt(entry[0], 10));

// Find the bottom three
const bottomThree = countSorted.slice(-3).map(entry => parseInt(entry[0], 10));

// Solution
console.log('Solution 1 =' + topThree[0] * topThree[1] * topThree[2])
console.log('Solution 2 =' + bottomThree[0] * bottomThree[1] * bottomThree[2])