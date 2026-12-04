import { readFileSync } from 'node:fs';
import test from 'node:test';

const input = readFileSync(
    new URL('./input.txt', import.meta.url),
    'utf8'
).trimEnd();

const baseInput = input.split(/\r?\n/);

const barcodes = baseInput;
var colours = [];

//Builds an array of all the barcode colours and their indexies
function findColours(barcodes) {
    for (let i in barcodes) {
        colours[i] = [];
        for (let j in barcodes[i]) {
            if (barcodes[i][j] !== '?') {
                colours[i].push([Number(i), Number(j), barcodes[i][j]]);
            }
        }
    }
}

findColours(barcodes);

//Finds the total number of instructions needed in Part 1
function findInstructions(colours) {
    let count = 0;
    
    for (let i in colours) {
        if (colours[i].length <= 1) {
            count++;
        } else {
            const lastIndex = colours[i][colours[i].length-1][1];
            for (let period = 1; period <= lastIndex + 1;  period++ ) {
                if (testPeriod(colours[i], period)) {
                    count += period;
                    break;
                }
            }
        }
    }
    return count;
}

function testPeriod(barcode, period) {
    const pattern = new Array(period);

    for (const colour of barcode) {
        if (pattern[colour[1] % period] === undefined) {
            pattern[colour[1] % period] = colour[2];
        } else if (pattern[colour[1] % period] != colour[2]) {
            return false;
        }
    }
    return true;
}

let partA = findInstructions(colours);

console.log('Part 1 Solution:', partA, 'instructions required');
