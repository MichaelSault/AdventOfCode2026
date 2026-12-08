import { readFileSync } from 'node:fs';
import test from 'node:test';

import Stack from './stack.js';

const input = readFileSync(
    new URL('./input.txt', import.meta.url),
    'utf8'
).trimEnd();

const inputLines = input.split(/\r?\n/);

const seed = inputLines[0].split("Seed: ")[1].split('');
const start = Number(inputLines[1].split("Password start: ")[1]);
const length = Number(inputLines[2].split("Password length: ")[1]);


function extendSeed() {
    const tempSeed = new Stack();
    let step = 0;

    while (seed.length < (length + start)) {
        for (let s = 0; s <= step; s++) {
            tempSeed.push(seed[step+s]);
        }
        while (!tempSeed.isEmpty()){
            seed.push(tempSeed.pop())
        }
        step++;
    }
    //console.log(tempSeed);
}

function findPassword(start, length) {
    let pass = [];
    for (let l = 0; l <= length-1; l++) {
        pass.push(seed[start + l - 1]);
    }
    return pass.join('');
}

function part1() {
    extendSeed();
    let password = findPassword(start, length);
    console.log("Part 1 - Password:", password);
}

part1();
