function sumArray(numbers: number[]): number {
  return numbers.reduce((acc: number, num: number) => acc + num, 0);
}

const nums: number[] = [3, 7, 9];
console.log("Sum:", sumArray(nums));


