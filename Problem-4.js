let checkingArray = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let inputArray = [1, 2, 8, 9, 12, 46, 76, 82, 15, 20, 30];
let result = {};

let count = 0;

for (let ele of checkingArray) {
  for (let item of inputArray) {
    if (item % ele === 0) {
      count++;
    }
  }
  result[ele] = count;
  count = 0;
}

console.log(result);
