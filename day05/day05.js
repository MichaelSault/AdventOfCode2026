import { readFileSync } from 'node:fs';

const input = readFileSync(
    new URL('./input.txt', import.meta.url),
    'utf8'
).trimEnd();

const buttons = input.split(" ");


function pushButton(curNum, button) {
    switch (button) {
        case '[bksp]':
            return delNum(curNum);
        case '[0->3]':
            return replaceNum(curNum, 0, 3);
        case '[*6]':
            return multiplyNum(curNum, 6);
        case '[7]':
            return appendNum(curNum, 7);
        case '[oct]':
            return octifyNum(curNum);
        case '[*8]':
            return multiplyNum(curNum, 8);
        case '[1]':
            return appendNum(curNum, 1);
        case '[1->9]':
            return replaceNum(curNum, 1, 9);
        case '[/2]':
            return divideNum(curNum, 2);
    }
}

function appendNum(curNum, A) {
    return (curNum * 10) + A;
}

function multiplyNum(curNum, A) {
    return curNum * A;
}

function divideNum(curNum, A) {
    return Math.floor(curNum / A);
}

function replaceNum(curNum, A, B) {
    return Number(curNum.toString().replaceAll(A, B));
}

function octifyNum(curNum) {
    return Number(curNum.toString(8));
}

function delNum(curNum) {
    return Math.trunc(curNum/10);
}

function findSumPart1() {
    let sum = 0;
    let uniqueResults = new Set();

    for (let button1 of buttons) {
        let num1 = 0;
        num1 = pushButton(0, button1);

        for (let button2 of buttons) {
            let num2 = 0;
            num2 = pushButton(num1, button2)
            for (let button3 of buttons) {
                let num3 = 0;
                num3 = pushButton(num2, button3);
                uniqueResults.add(num3);
            }
        }
    }
    
    for (let num of uniqueResults) {
        sum += num;
    }
    console.log("The final Sum for Part 1 is", sum);
}


function findSumPart2() {
    let sum = 0;
    let uniqueResults = new Set([0]);

    for (let num of uniqueResults) {
        for (let button of buttons) {
            let curNum = pushButton(num, button);
            
            if (curNum <= 9999) {
                uniqueResults.add(curNum);
            }
        }
    }
    
    for (let num of uniqueResults) {
        sum += num;
    }
    console.log("The final Sum for Part 2 is", sum);
}


findSumPart1();
findSumPart2();
