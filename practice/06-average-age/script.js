// Task 6: averageAge (Easy)
// Calculate the average age of the users.
//
// - Use reduce to add all ages.
// - Divide the sum by the number of users and log the result.
//
// Expected result:
// 25

const users = [
  { name: "Aisha", age: 25, city: "Muscat" },
  { name: "Omar", age: 17, city: "Sohar" },
  { name: "Sara", age: 31, city: "Muscat" },
  { name: "Ali", age: 27, city: "Salalah" },
];

// your code
const total= users.reduce((sum, u) => sum +u.age, 0)
const result = total/ users.length;
console.log(result);
