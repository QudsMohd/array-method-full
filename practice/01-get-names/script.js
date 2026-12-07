// Task 1: getNames (Easy)
// Make an array with the name of every product.
//
// - Use map.
// - Save the result in a variable and log it.
//
// Expected result:
// ["Keyboard", "Mouse", "Monitor"]

const products = [
  { name: "Keyboard", price: 12 },
  { name: "Mouse", price: 5 },
  { name: "Monitor", price: 60 },
];

// your code
console.log(products.map((product) => product.name));



