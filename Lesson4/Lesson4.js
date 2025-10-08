let radNums1 = [];
let radNums2 = [];
let radNums3 = [];
let radNums4 = [];


function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}


for(let i =0;i<10;i++){
    radNums1.push(getRandomInt(1,10));
}

for(let i =0;i<10;i++){
    radNums2.push(getRandomInt(1,10));
}

for(let i =0;i<10;i++){
    radNums3.push(getRandomInt(1,10));
}

for(let i =0;i<10;i++){
    radNums4.push(getRandomInt(65,122));
}


function removeEven(arr){
    for(let i = arr.length - 1;i >= 0;i--){
        let check = arr[i] % 2;
        if(check === 0){
            arr.splice(i, 1);
        }
    }
    return arr;
}

function numCheck(arr, num){
    for(let i = arr.length - 1;i >= 0;i--){
        if(arr[i] === num){
            return true;
        }
        else return false;
    }
}

function removeDup(arr){
    let newSet = new Set(arr);
    return newSet;
}

function ascii(arr){
    let newMap = new Map();
    for(let i = arr.length - 1;i >= 0;i--){
        newMap.set(arr[i], String.fromCharCode(arr[i]));
    }
    return newMap;
}

console.log(`list 1: ${radNums1}`);
console.log(removeEven(radNums1));


console.log(`list 2: ${radNums2}`);
console.log(numCheck(radNums2, 2));

console.log(`list 3: ${radNums3}`);
console.log(removeDup(radNums3));

console.log(`list 4: ${radNums4}`);
console.log(ascii(radNums4));