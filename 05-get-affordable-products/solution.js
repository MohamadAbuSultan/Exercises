const products = [
  { name: "Laptop", price: 1000, inStock: true },
  { name: "Mouse", price: 50, inStock: false },
  { name: "Keyboard", price: 100, inStock: true },
  { name: "Monitor", price: 500, inStock: true }
];

function getAffordableProducts(products) {
  return products
    .filter((product) => product.inStock === true && product.price <= 500)
    .map((product) => product.name);
}

console.log(getAffordableProducts(products));
