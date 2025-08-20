
function findMax(arr: number[]): number | null {
  if (arr.length === 0) return null;
  return Math.max(...arr);
}

const numbers1: number[] = [3, 7, 9, 2, 5];
const numbers2: number[] = [];

console.log("Max of [3, 7, 9, 2, 5]:", findMax(numbers1));
console.log("Max of empty array:", findMax(numbers2));
