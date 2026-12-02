import { log } from 'node:console';
import fs from 'node:fs';

const program = fs.readFileSync('./daytwo/input.txt', 'utf8').trim();
const waypoints = ['r', 'o', 'y', 'g', 'b', 'v']
let optimizedProgram = '';

const available = {};
for (const char of program) {
  available[char] = (available[char] || 0) + 1;
}

const circuitLength = waypoints.length
let currentIndex = 0;

for (let i = 1; i <= program.length; i++) {
  let bestChar = null;
  let maxDistance = -1;
  for (const char of waypoints) {
    if (available[char] > 0) {
      const targetWaypoint = waypoints.indexOf(char);
      const distance = getStepDistance(currentIndex, targetWaypoint);
      if (distance > maxDistance) {
        maxDistance = distance;
        bestChar = char;
      }
    }
  }

  optimizedProgram += bestChar;
  currentIndex = waypoints.indexOf(bestChar);
  available[bestChar]--;
}

function getTraveledDistance(selectedProgram) {
  let current = 0
  let totalDistance = 0
  for(const line of selectedProgram) {
    const targetWaypoint = waypoints.indexOf(line)
    let distanceTraveled = getStepDistance(current, targetWaypoint);
    totalDistance += distanceTraveled
    current = targetWaypoint
  }

  return totalDistance
}

function getStepDistance(fromIndex, toIndex) {
  let distance = (toIndex - fromIndex + circuitLength) % circuitLength;
  return distance === 0 ? circuitLength : distance;
}

console.log("Mouvements totaux :", getTraveledDistance(program));
console.log("Distance maximale optimisée :", getTraveledDistance(optimizedProgram));