// Task 10: cheapNames (Medium)
// Find the products that are in stock and cost less than 20 OMR.
//
// - Chain filter and map.
// - Log the array of names.
//
// Expected result:
// ["Keyboard", "Cable"]

const products = [
  { name: "Keyboard", price: 12, inStock: true },
  { name: "Mouse", price: 5, inStock: false },
  { name: "Monitor", price: 60, inStock: true },
  { name: "Cable", price: 3, inStock: true },
  { name: "Webcam", price: 25, inStock: true },
];

// your code
const result = products
.filter((product)=> product.inStock && product.price<20 )
.map((product)=> product.name);

console.log(result);