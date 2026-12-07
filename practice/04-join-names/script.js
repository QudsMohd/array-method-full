// Task 4: joinNames (Easy)
// Make one text from the items of an array.
//
// - Use map to get the names of the products, then join to make one text. Separate the names with a comma and a space.
// - Log the text.
// - Do the same with the prices: put " + " between them, as in an addition. Log this text too.
//
// Expected result:
// Keyboard, Mouse, Monitor
// 12 + 5 + 60

const products = [
  { name: "Keyboard", price: 12 },
  { name: "Mouse", price: 5 },
  { name: "Monitor", price: 60 },
];

// your code
const names= products.map((p)=> p.name);
const prices= products.map((p)=> p.price);

console.log(names.join(','));
console.log(prices.join('+'));