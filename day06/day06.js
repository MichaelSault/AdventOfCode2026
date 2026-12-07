import { readFileSync } from 'node:fs';

const input = readFileSync(
    new URL('./input.txt', import.meta.url),
    'utf8'
).trimEnd();

const inputLines = input.split(/\r?\n/);
const connections = new Map();

function mapAdjacent(nodes) {
    for (let line of inputLines) {
        let [node, neighbours] = line.split('-');

        neighbours = neighbours.split(',');

        for (let neighbour of neighbours) {
            addNode(Number(node), Number(neighbour));
        }
    }
}

function addNode(a, b) {
    if (!connections.has(a)){
        connections.set(a, new Set());
    }

    if (!connections.has(b)) {
        connections.set(b, new Set());
    }

    connections.get(a).add(b);
    connections.get(b).add(a);
}

function trimOutterLayer() {
    let edgeNodes = [];
    for (let [node, neighbours] of connections) {
        if (neighbours.size < 4) {
            edgeNodes.push(node);
        }
    }

    for (let node of edgeNodes) {
        for (let neighbour of connections.get(node)) {
            connections.get(neighbour).delete(node);
        }
        connections.delete(node);
    }
    console.log(connections);
}

function Part1 () {
    mapAdjacent(inputLines);

    while (connections.size > 1) {
        trimOutterLayer();
    }
    console.log("The center node is", connections.keys().next().value)
}


Part1();
console.log(connections);