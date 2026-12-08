import { readFileSync } from 'node:fs';
import test from 'node:test';

const input = readFileSync(
    new URL('./input.txt', import.meta.url),
    'utf8'
).trimEnd();

const inputLines = input.split(/\r?\n/);
const steps = new Map();
const cords = new Map();
const nodes = new Set();
const equations = [];


function parseSteps() {
    for (let line of inputLines) {
        let step = line.split(' ');
        steps.set(steps.size, [step[0], step.slice(1)]);
    }
}

function getCords() {
    for (let [node, info] of steps.values()) {
        let vars;
        let xy = [0,0];

        if (info.length === 3) {
            vars = new Map([[node, 1]]);
            xy = info[2].split(',').map(Number);
        } else if (info.includes("from")) {
            vars = new Map([[node, 1], [info[3], -1]]);
            xy = info[1].split(',').map(Number);
        } else if (info.includes("between")) {
            vars = new Map([[node, 2], [info[2], -1], [info[4], -1]]);
        }

        for (let node of vars.keys()) {
            nodes.add(node);
        }

        equations.push({vars, xy});
    }
}

function solveCords() {
    let used = new Set();

    for (let node of nodes) {
        let pivot = equations.find(eq => eq.vars.has(node) && !used.has(eq));

        if (!pivot) {
            continue;
        }

        used.add(pivot);

        for (let eq of equations) {
            if (eq === pivot || !eq.vars.has(node)) {
                continue;
            }

            let factor = (eq.vars.get(node) / pivot.vars.get(node));

            for (let [key, value] of pivot.vars) {
                let result = (eq.vars.get(key) || 0) - factor * value;

                if (result === 0) {
                    eq.vars.delete(key);
                } else {
                    eq.vars.set(key, result);
                }
            }

            eq.xy[0] -= factor * pivot.xy[0];
            eq.xy[1] -= factor * pivot.xy[1];
        }
    }

    for (let eq of equations) {
        if (eq.vars.size !== 1) continue;

        for (let [node, value] of eq.vars) {
            cords.set(node, [eq.xy[0]/value, eq.xy[1]/value]);
        }
    }
}

function part2() {
    parseSteps();
    getCords();
    solveCords();

    console.log ("Part 2 - The Barrel is burried at", cords.get('X'));
}

part2();