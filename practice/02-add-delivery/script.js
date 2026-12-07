// Task 2: addDelivery (Easy)
// Make an array with the price of every product plus 2 OMR for delivery.
//
// - Use map and return a number for every product.
// - Log the new array.
// - Then log the price of the first product. It must not change.
//
// Expected result:
// [14, 7, 62]
// 12

const products = [
  { name: "Keyboard", price: 12 },
  { name: "Mouse", price: 5 },
  { name: "Monitor", price: 60 },
];

// your code
console.log(products.map((product) => product.price +2));
