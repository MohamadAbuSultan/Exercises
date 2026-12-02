const cart = [
  { product: "Laptop", price: 1000, quantity: 1 },
  { product: "Mouse", price: 50, quantity: 3 },
  { product: "Keyboard", price: 100, quantity: 2 }
];

function getCartTotal(cart) {
  return cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
}

console.log(getCartTotal(cart));
