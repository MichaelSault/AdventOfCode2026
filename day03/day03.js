import { readFileSync } from 'node:fs';

const input = readFileSync(
    new URL('./input.txt', import.meta.url),
    'utf8'
).trimEnd();

const inputLines = input.split(/\r?\n/);

let trees = [];


//Builds an array of all the tree co-ordinates
function findTrees(inputLines) {
    for (let y in inputLines) {
        for (let x in inputLines[y]) {
            if (inputLines[x][y] == '#') {
                trees.push([Number(x), Number(y)]);
            }
        }
    }
}

findTrees(inputLines);

//Finds the total number of squares - Part 1
function findSquares(trees) {
    let count = 0;
    let topLeft = [0,0];
    let topRight = [0,0];
    
    for (let t in trees) {
        topLeft = trees[t];

        for (let t1 in trees) {
            topRight = trees[t1];

            if ((topLeft[1] == topRight[1])&&(topLeft[0] < topRight[0])){
                let width = topRight[0] - topLeft[0];
                if ((inputLines[topLeft[0]][topLeft[1]+width] == '#')&&(inputLines[topRight[0]][topRight[1]+width] == '#')){
                    count++;
                }
            }
            
        }
    }
    return count;
}

let partA = findSquares(trees);
console.log('Part 1 Solution:', partA, 'squares');


//Finds the total number of angled squares - Part 2
function findDiamonds(trees) {
    let count = 0;
    let topLeft = [0,0];
    let topRight = [0,0];

    for (let t in trees) {
        topLeft = trees[t];
        
        for (let t1 in trees) {
            topRight = trees[t1];
            if ((topLeft[1] <= topRight[1])&&(topLeft[0] < topRight[0])){
                let width = topRight[0] - topLeft[0];
                let height = topRight[1] - topLeft[1];

                if ((inputLines[topLeft[0]-height]?.[topLeft[1]+width] == '#')&&(inputLines[topRight[0]-height]?.[topRight[1]+width] == '#')){
                    count++;
                }
            }
        }
    }
    return count;
}

let partB = findDiamonds(trees);
console.log('Part 2 Solution:', partB, 'diamonds');

