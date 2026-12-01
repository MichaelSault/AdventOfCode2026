import { readFileSync } from 'node:fs';

const input = readFileSync(
    new URL('./input.txt', import.meta.url),
    'utf8'
).trimEnd();

const inputLines = input.split(/\r?\n/);

var IDs = [];

//assigns each number a value based on how often they appear
for (let i in inputLines) {
    var found = false;
    for (let j in IDs) {
        if (inputLines[i] == IDs[j][0]) {
            IDs[j][1] += 1;
            //console.log(IDs[j][1])
            found = true;
            break;
        }
    }
    if (!found) {
        IDs.push([inputLines[i], 1]);
    }
    //console.log("new entry", inputLines[i], 1);
    //console.log(IDs);
}

//Part A involves finding the three largest elements
//find the three largest elements
var first = [0, 0];
var second = [0, 0];
var third = [0, 0];

for (let m in IDs) {
    if (IDs[m][1] > first[1]) {
        third = second;
        second = first;
        first = IDs[m]

    } else if (IDs[m][1] > second[1]) {
        third = second;
        second = IDs[m];

    } else if (IDs[m][1] > third[1]) {
        third = IDs[m];
    }
    //console.log ('first', first, 'second', second, 'third', third);
}
console.log("Three Most Common Parts:", Number(first[0]), Number(second[0]), Number(third[0]));
console.log("Part A Solution:", Number(first[0])*Number(second[0])*Number(third[0]));


//Part B involves finding the three smallest elements
//find the three smallest elements
var last = [999, 999];
var secondLast = [999, 999];
var thirdLast = [999, 999];

for (let m in IDs) {
    if (IDs[m][1] < last[1]) {
        thirdLast = secondLast;
        secondLast = last;
        last = IDs[m];

    } else if (IDs[m][1] < secondLast[1]) {
        thirdLast = secondLast;
        secondLast = IDs[m];

    } else if (IDs[m][1] < thirdLast[1]) {
        thirdLast = IDs[m];
    }
}

console.log("Three Least Common Parts:", Number(last[0]), Number(secondLast[0]), Number(thirdLast[0]));
console.log("Part B Solution:", Number(last[0])*Number(secondLast[0])*Number(thirdLast[0]));