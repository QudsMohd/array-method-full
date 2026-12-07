// Task 8: sortNumbers (Medium)
// Sort the scores from smallest to biggest and from biggest to smallest.
//
// - Use a compare function.
// - Sort a copy with slice(), so the original array stays the same.
// - Log the smallest-first array, then the biggest-first array, then the original array.
//
// Expected result:
// [9, 25, 70, 100]
// [100, 70, 25, 9]
// [70, 9, 100, 25]

const scores = [70, 9, 100, 25];

// your code
const smallest = scores.slice().sort((a,b) => a - b);
const biggest = scores.slice().sort((a,b) => b - a);
 console.log(smallest);
 console.log(biggest);
 console.log(scores);