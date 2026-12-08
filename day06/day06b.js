import { readFileSync } from 'node:fs';

const input = readFileSync(
    new URL('./input.txt', import.meta.url),
    'utf8'
).trimEnd();

const inputLines = input.split(/\r?\n/);
const connections = new Map();

const lightID = 2026; //given in part 2 instructions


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


function findCorners(){
    const corners = [];

    for (let [node, neighbours] of connections) {
        if (neighbours.size == 2) {
            corners.push(node);
        }
    }
    return corners;
}

function bfs(start) {
    let queue = [start];
    let distances = new Map();

    distances.set(start, 0);

    while(queue.length > 0) {
        let node = queue.shift();

        for (let neighbour of connections.get(node)) {
            if (!distances.has(neighbour)) {
                distances.set(neighbour, distances.get(node) + 1);
                queue.push(neighbour);
            }
        }
    }

    return distances;
}

function findCords(lightID, distancesA, distancesB, width) {
    let x = (distancesA.get(lightID) - distancesB.get(lightID) + width)/2;
    let y = distancesA.get(lightID) - x;

    return [x,y]
}

function rotateGrid(a, b, c, target) {
    const orientations = [
        ([x, y]) => [x, y],
        ([x, y]) => [-x, y],
        ([x, y]) => [x, -y],
        ([x, y]) => [-x, -y],
        ([x, y]) => [y, x],
        ([x, y]) => [-y, x],
        ([x, y]) => [y, -x],
        ([x, y]) => [-y, -x]
    ];

    for (let orient of orientations) {
        let [ax, ay] = orient(a);
        let [bx, by] = orient(b);
        let [cx, cy] = orient(c);

        // Shift light 1 to its required coordinates
        let offsetX = 47 - ax;
        let offsetY = 30 - ay;

        // Check whether lights 2 and 3 also line up
        if (
            bx + offsetX === 29 &&
            by + offsetY === 59 &&
            cx + offsetX === 56 &&
            cy + offsetY === 35
        ) {
            let [x, y] = orient(target);

            return [x + offsetX, y + offsetY];
        }
    }
}

function part2() {
    mapAdjacent();
    let corners = findCorners();
    let distancesA = bfs(corners[0]);
    let width = Math.sqrt(connections.size) - 1; //distance between nearest corner is the width

    //find an adjacent corner
    let cornerB;

    for (let c of corners) {
        if (distancesA.get(c) === width) {
            cornerB = c;
            break;
        }
    }

    let distancesB = bfs(cornerB);

    let a = findCords(1, distancesA, distancesB, width);
    let b = findCords(2, distancesA, distancesB, width);
    let c = findCords(3, distancesA, distancesB, width);

    let lid = findCords(lightID, distancesA, distancesB, width);


    return rotateGrid(a, b, c, lid);
    
}


console.log('Part 2 -', lightID, 'is located at', part2());