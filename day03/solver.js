import { count } from 'node:console';
import fs from 'node:fs';

const input = fs.readFileSync('./day03/input.txt', 'utf8').trim();
const testGrid = `#.###
.##.#
##.##
.#.#.
.##.#`


function squareCount(input) {
  const grid = input.trim().split('\n')
  const rows = grid.length
  const cols = grid[0].length

  let squareInsideGrid = 0

  for (let y1 = 0 ; y1 < rows ; y1++ ) {
    const treeOnLine = []

    for (let x = 0 ; x < cols ; x++) {
      if (grid[y1][x] === "#") treeOnLine.push(x)
    }
  
    for (let i = 0; i < treeOnLine.length; i++) {
      for (let j = i + 1; j < treeOnLine.length; j++) {
        const x1 = treeOnLine[i]
        const x2 = treeOnLine[j]
        const width = x2 - x1
        const height = y1 + width

        if (height < rows) {
          if (grid[height][x1] === '#' && grid[height][x2] === '#' ) squareInsideGrid++
        }
      }
    }
  }

  return squareInsideGrid
}

function countAllSquares(input) {
    const grid = input.trim().split('\n').map(line => line.trim());
    const rows = grid.length;
    const cols = grid[0].length;

    const trees = [];
    const treeSet = new Set(); 

    for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
            if (grid[y][x] === '#') {
                trees.push({ x, y });
                treeSet.add(`${x},${y}`);
            }
        }
    }

    let squareCount = 0;
    const n = trees.length;

    for (let i = 0; i < n; i++) {
        const A = trees[i];
        for (let j = i + 1; j < n; j++) {
            const B = trees[j];

            const dx = B.x - A.x;
            const dy = B.y - A.y;

            const C1 = { x: B.x - dy, y: B.y + dx };
            const D1 = { x: A.x - dy, y: A.y + dx };

            const C2 = { x: B.x + dy, y: B.y - dx };
            const D2 = { x: A.x + dy, y: A.y - dx };

            if (
                treeSet.has(`${C1.x},${C1.y}`) && 
                treeSet.has(`${D1.x},${D1.y}`)
            ) {
                squareCount++;
            }

            if (
                treeSet.has(`${C2.x},${C2.y}`) && 
                treeSet.has(`${D2.x},${D2.y}`)
            ) {
                squareCount++;
            }
        }
    }

    return squareCount / 4;
}

console.log(squareCount(input))
console.log(countAllSquares(input))