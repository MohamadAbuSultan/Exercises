const orders = [
  { product: "Laptop", price: 1000, quantity: 1 },
  { product: "Mouse", price: 50, quantity: 3 },
  { product: "Keyboard", price: 100, quantity: 2 },
  { product: "Monitor", price: 500, quantity: 2 }
];

function getExpensiveOrders(orders) {
  return orders
    .filter((order) => order.price * order.quantity >= 500)
    .map((order) => order.product);
}

console.log(getExpensiveOrders(orders));
