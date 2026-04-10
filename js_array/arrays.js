function getRandomInt(min, max) {
    if (max == undefined) {
        max = min;
        min = 0;
    }
    return Math.floor(Math.random() * (max - min) + min);
}

function printArray(arr) {
    for (let i = 0; i < arr.length; ++i) {
        console.log(`[${i +1 }] - ${arr[i]}`);
    }
}

function fillArray(arr, size) {
    for (let i = 0; i < size; ++i) {
        arr.push(getRandomInt(20));
    }
}

function isKratneInArray(arr, num) {
    let isKratneIn = false;
    for (let i = 0; i < arr.length; ++i) {
        if (arr[i] % num == 0) {
            isKratneIn = true;
            break;
        }
    }
    return isKratneIn;
}



let arr1 = [];
fillArray(arr1, 20);
printArray(arr1);
let isIncludeKratne7 = arr1.filter(num => num % 7 === 0).length > 0
console.log(`Масив${isIncludeKratne7 ? "" : " не"} містить кратне 7`);
arr1.sort((a,b) => b-a);
console.log(arr1);
arr1.fill(0, arr1.length/2);
console.log(arr1);
arr1.splice(0, 3);
console.log(arr1);
let repeat_vals = []
for (let i = 0; i < arr1.length; ++i) {
    if (arr1.includes(arr1[i], i) && !repeat_vals.includes(arr1[i])) {
        console.log(`${arr1[i]} повторяється!`);
        repeat_vals.push(arr1[i]);
    }
}
let arr2 = arr1.slice(1, arr1.length-1)
console.log(arr2);
let count_even = arr2.filter(num => num % 2 === 0).length
console.log(`Кількість парних: ${count_even}`);