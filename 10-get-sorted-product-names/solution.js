const products = [
  { name: "Laptop", price: 1000 },
  { name: "Mouse", price: 50 },
  { name: "Monitor", price: 500 },
  { name: "Keyboard", price: 100 }
];

function getSortedProductNames(products) {
  return [...products]
    .sort((a, b) => a.price - b.price)
    .map((product) => product.name);
}

console.log(getSortedProductNames(products));
