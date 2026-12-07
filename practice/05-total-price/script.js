// Task 5: totalPrice (Easy)
// Calculate the total price of all products.
//
// - Use reduce with the start value 0.
// - Log the total.
//
// Expected result:
// 77

const products = [
  { name: "Keyboard", price: 12 },
  { name: "Mouse", price: 5 },
  { name: "Monitor", price: 60 },
];

// your code

const total= products.reduce((sum, p) => sum +p.price, 0);
console.log(total);