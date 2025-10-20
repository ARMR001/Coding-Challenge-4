// #1
//Given an array of multiple values, write a function that returns the sum of its numbers.
//For example, findSum([1,2,3]) should return 6.

function findSum(arr) {
  let results = 0;
  for (let i = 0; i < arr.length; i++) {
    results += arr[i];
  }
  return results;
}

//Test Cases (4/4)
console.log(findSum([1, 2, 3])); //to return 6
console.log(findSum([1, 3, 5])); //to return 9
console.log(findSum([-1, 2, -3])); //to return -2
console.log(findSum([-2, 0, 2])); //to return 0

// #2
// Given an array with multiple values, write a function that returns a new array with two elements. The first value in the new array should be the minimum value in the original array. The second value in the new array should be the maximum value in the original array.
// For example, findMinMax([1,3,5]) should return [1, 5]. Similarly, findMinMax([-1,-3,10]) should return [-3, 10].

function findMinMax(arr) {
  if (arr.length === 0) return [];
  let min = arr[0];
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return [min, max];
}

// Test Cases (4/4)
console.log(findMinMax([1, 3, 5])); //to return [1,5]
console.log(findMinMax([-1, 3, 5])); //to return [-1,5]
console.log(findMinMax([-1, -3, -5])); //to return [-5,-1]
console.log(findMinMax([-1, -3, 10])); //to return [-3,10]

// #3
// Given array of numbers, create function to replace last value with number of positive values.
// Example, countPositives([-1,1,1,1]) changes array to [-1,1,1,3] and returns it.

function countPositives(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > 0) {
      count++;
    }
  }
  let result = [...arr];
  if (result.length > 0) {
    result[result.length - 1] = count;
  }
  return result;
}

// Test Cases (3/3)
console.log(countPositives([-1, 1, 1, 1])); //to return [-1,1,1,3]
console.log(countPositives([-1, -5, -5, 10])); //to return [-1,-5,-5,1]
console.log(countPositives([1, 2, 3, 2])); //to return [1,2,3,4]

// #4
// Given an array, write a function that prints values that are greater than its 2nd value in the array.
// For example, given [1,3,5,7,9,13], it should print/log 5, 7, 9, and 13. Assume that the array has at least 2 values. Have the function also return the sum of the numbers that were printed/logged.

function valGreaterThanSecond(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > arr[1]) {
      console.log(arr[i]);
      sum += arr[i];
    }
  }

  return sum;
}

// Test Cases (5/5)
console.log(valGreaterThanSecond([1, 3, 5, 7, 9, 13])); //to log 5 7 9 13
// console.log(valGreaterThanSecond([1, 3, 5, 7, 9, 13])); //to return 34
console.log(valGreaterThanSecond([1, 3, -5, 7, -9, 13])); //to log 7 13
console.log(valGreaterThanSecond([1, 5, 3, 7, 0, 19])); //to log 7 19
// console.log(valGreaterThanSecond([1, 5, 3, 7, 0, 19])); //to return 26
