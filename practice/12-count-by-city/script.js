// Task 12: countByCity (Hard)
// Count how many users live in every city.
//
// - Use reduce with an empty object {} as the start value.
// - For every user: if the city is not in the object yet, set it to 1, otherwise add 1.
// - Return the object from the callback and log the result.
//
// Expected result:
// {"Muscat": 2, "Sohar": 1, "Salalah": 1}

const users = [
  { name: "Aisha", age: 25, city: "Muscat" },
  { name: "Omar", age: 17, city: "Sohar" },
  { name: "Sara", age: 31, city: "Muscat" },
  { name: "Ali", age: 27, city: "Salalah" },
];

// your code
const result = users
.reduce((acc, u)=> {
  if(acc[u.city]){
    acc[u.city]++
  }
  else{
    acc[u.city] =1;

  }
  return acc;

} , {});
console.log(result);

