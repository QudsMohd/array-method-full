// Task 13: topThree (Hard)
// Show the names of the three most expensive products, the most expensive first.
//
// - Sort a copy by price, biggest first.
// - slice(0, 3) takes the first three items.
// - Use map to get the names and log them.
//
// Expected result:
// ["Monitor", "Webcam", "Keyboard"]

const products = [
  { name: "Keyboard", price: 12, inStock: true },
  { name: "Mouse", price: 5, inStock: false },
  { name: "Monitor", price: 60, inStock: true },
  { name: "Cable", price: 3, inStock: true },
  { name: "Webcam", price: 25, inStock: true },
];

// your code
const result = products
.slice().sort((a,b) => b.price - a.price)
.slice(0,3)
.map((p)=> p.name)

console.log(result);


