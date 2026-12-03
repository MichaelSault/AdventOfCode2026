import { readFileSync } from 'node:fs';

const input = readFileSync(
    new URL('./input.txt', import.meta.url),
    'utf8'
).trimEnd();

var pattern = 'roygbv';

//Finds the length of the path in part 1
function traversePath(path) {
    var distance = 0;
    var current = 'r';

    for (let i in path) {
        let next = path[i];
        let nextIndex = pattern.indexOf(next);
        let currIndex = pattern.indexOf(current);

        if (currIndex < nextIndex) {
            distance += (nextIndex - currIndex);
        } else if (currIndex > nextIndex) {
            distance += ((6 - currIndex) + nextIndex);
        } else if (currIndex == nextIndex) {
            distance += 6;
        }

        current = next;
    }
    return distance;
}

let partA = traversePath(input);
console.log('Part A Solution:', partA);

//creates a new sorted array
function sortPath(path) {
    let temp = [[],[],[],[],[],[]];
    for (let i in path) {
        switch (path[i]) {
            case 'r':
                temp[0].push('r');
                break;
            case 'v':
                temp[1].push('v');
                break;
            case 'b':
                temp[2].push('b');
                break;
            case 'g':
                temp[3].push('g');
                break;
            case 'y':
                temp[4].push('y');
                break;
            case 'o':
                temp[5].push('o');
                break;
        }
    }

    return temp.flat();
}

let sortedPath = sortPath(input);
let partB = traversePath(sortedPath);

console.log('Part B Solution:', partB);