// Task 7: someEvery (Medium)
// Answer two questions about the users.
//
// - Log true or false: is there at least one user under 18? Use some.
// - Log true or false: do all users live in Muscat? Use every.
//
// Expected result:
// true
// false

const users = [
  { name: "Aisha", age: 25, city: "Muscat" },
  { name: "Omar", age: 17, city: "Sohar" },
  { name: "Sara", age: 31, city: "Muscat" },
  { name: "Ali", age: 27, city: "Salalah" },
];

// your code

console.log(users.some((a) => a.age<18));
console.log(users.every((c) => c.city === "Muscat"));
