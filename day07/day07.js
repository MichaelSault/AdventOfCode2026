import { readFileSync } from 'node:fs';
import test from 'node:test';

const input = readFileSync(
    new URL('./input.txt', import.meta.url),
    'utf8'
).trimEnd();

const inputLines = input.split(/\r?\n/);
const steps = new Map();
const cords = new Map();

function parseSteps() {
    for (let line of inputLines) {
        let step = line.split(' ');
        steps.set(step[0], step.slice(1));
    }
}

function getCords() {
    for (let [node, info] of steps) {
        if (info.length === 3) {
            cords.set(node, info[2].split(',').map(Number));
        }
    }
}

function solveCords() {
    for (let [node, info] of steps) {
        if (info.includes("from")) {
            if (cords.has(info[3])) {
                let xy = cords.get(info[3]);
                let dxy = info[1].split(',').map(Number);
                cords.set(node, [dxy[0]+xy[0], dxy[1]+xy[1]]);
            } 
        } else if (info.includes("between")) {
            if (cords.has(info[2]) && cords.has(info[4])) {
                let xy1 = cords.get(info[2]);
                let xy2 = cords.get(info[4]);
                
                cords.set(node, [(xy1[0]+xy2[0])/2, (xy1[1]+xy2[1])/2]);
            } 
        } 
    }
}

function part1() {
    parseSteps();
    getCords();

    while (!cords.has('SHOVEL')) {
        solveCords();
    }

    console.log ("Part 1 - SHOVEL is burried at", cords.get('SHOVEL'));
}

part1();