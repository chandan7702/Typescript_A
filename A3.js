function findMax(arr) {
    if (arr.length === 0)
        return null;
    return Math.max.apply(Math, arr);
}
var numbers1 = [3, 7, 9, 2, 5];
var numbers2 = [];
console.log("Max of [3, 7, 9, 2, 5]:", findMax(numbers1));
console.log("Max of empty array:", findMax(numbers2));
