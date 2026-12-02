# Exercise 7 — Get Cart Total

## 📝 Problem Statement

Write a function `getCartTotal(cart)` that takes an array of cart items and returns the **total price of all items**. Calculate each item's total by multiplying its price by its quantity, then add all item totals together.

---

## 📥 Input

```js
const cart = [
  { product: "Laptop", price: 1000, quantity: 1 },
  { product: "Mouse", price: 50, quantity: 3 },
  { product: "Keyboard", price: 100, quantity: 2 }
];
```

---

## ⚙️ Constraints

- ✅ Use `reduce()` to combine the cart items into one total.
- ❌ Do **not** use `map()` or `for` loops.

---

## 📤 Expected Output

```js
1350
```

---

## 💡 Hint

`reduce()` passes the accumulated value and the current item to its callback. Start the total at `0`, then add `item.price * item.quantity` for each item.

```js
array.reduce((total, item) => {
  return total + item.price * item.quantity;
}, 0)
```

For the mini example `const numbers = [10, 20, 30]`, what will `numbers.reduce((sum, num) => sum + num, 0)` return?
