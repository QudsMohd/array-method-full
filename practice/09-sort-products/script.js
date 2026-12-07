// Task 9: sortProducts (Medium)
// Show the product names, the cheapest product first.
//
// - Sort a copy of the products by price.
// - Use map to get the names and log them.
// - Then log the name of the first product in the original array. It must still be "Keyboard".
//
// Expected result:
// ["Cable", "Mouse", "Keyboard", "Webcam", "Monitor"]
// Keyboard

const products = [
  { name: "Keyboard", price: 12, inStock: true },
  { name: "Mouse", price: 5, inStock: false },
  { name: "Monitor", price: 60, inStock: true },
  { name: "Cable", price: 3, inStock: true },
  { name: "Webcam", price: 25, inStock: true },
];

// your code
const des = products.slice().sort((a,b) => a.price - b.price);
 console.log(des.map((p) => p.name));
console.log(products[0].name)
