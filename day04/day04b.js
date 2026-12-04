import { readFileSync } from 'node:fs';
import test from 'node:test';

const input = readFileSync(
    new URL('./input.txt', import.meta.url),
    'utf8'
).trimEnd();

const baseInput = input.split(/\r?\n/);

const barcodes = baseInput.join("");
var colours = [];

//Builds an array of all the barcode colours and their indexies
function findColours(barcodes) {
    for (let i in barcodes) {
        if (barcodes[i] !== '?') {
            colours.push([Number(i), barcodes[i]]);
        }
    }
}

findColours(barcodes);
console.log(colours);

//Finds the total number of instructions needed in Part 2
function findInstructions(colours) {
    let count = 0;

    const lastIndex = colours[colours.length-1][0];
    for (let period = 1; period <= lastIndex + 1;  period++ ) {
        if (testPeriod(colours, period)) {
            count += period;
            break;
        }
    }

    return count;
}

function testPeriod(barcode, period) {
    const pattern = new Array(period);

    for (const colour of barcode) {
        if (pattern[colour[0] % period] === undefined) {
            pattern[colour[0] % period] = colour[1];
        } else if (pattern[colour[0] % period] != colour[1]) {
            return false;
        }
    }
    return true;
}

let partB = findInstructions(colours);

console.log('Part 2 Solution:', partB, 'instructions required');