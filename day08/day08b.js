import { readFileSync } from 'node:fs';
import test from 'node:test';

const input = readFileSync(
    new URL('./input.txt', import.meta.url),
    'utf8'
).trimEnd();

const inputLines = input.split(/\r?\n/);

const seed = inputLines[0].split("Seed: ")[1].split('');
const start = Number(inputLines[1].split("Password start: ")[1]) + 100000000000000;
const length = Number(inputLines[2].split("Password length: ")[1]);


function findChar(index) {
    let seedLength = seed.length; //length of the initial seed
    let step = Math.floor((Math.sqrt(8*(index-seedLength)+1)-1)/2); //calculates the step that the target was added to the seed
    let offset = index - (seedLength + (step*(step+1)/2));  //calculates the position of the character in it's own step
    let newIndex = (2*step-offset); //calculates the index where the character was added from

    if (newIndex >= seedLength) {   //loop if not in the original seed length
        return findChar(newIndex)
    } else {
        return seed[newIndex];
    }
}

function findPassword() {
    let pass = [];
    for (let l = 0; l <= length-1; l++) {
        pass.push(findChar(start + l - 1));
    }
    return pass.join('');
}

function part2() {
    let password = findPassword();
    console.log("Part 2 - Password:", password);
}

part2();
