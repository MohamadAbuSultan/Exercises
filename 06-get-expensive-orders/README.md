# Exercise 6 — Get Expensive Orders

## 📝 Problem Statement

Write a function `getExpensiveOrders(orders)` that takes an array of orders and returns **the product names for orders with a total of $500 or more**. An order's total is its price multiplied by its quantity.

---

## 📥 Input

```js
const orders = [
  { product: "Laptop", price: 1000, quantity: 1 },
  { product: "Mouse", price: 50, quantity: 3 },
  { product: "Keyboard", price: 100, quantity: 2 },
  { product: "Monitor", price: 500, quantity: 2 }
];
```

---

## ⚙️ Constraints

- ✅ Pass the orders array to the function.
- ✅ Use `filter()` to check the order total and `map()` to return product names.
- ✅ Use a clear callback parameter name such as `order`.

---

## 📤 Expected Output

```js
["Laptop", "Monitor"]
```

---

## 💡 Hint

Calculate each order's total as `order.price * order.quantity` inside `filter()`, then map each matching order to its product name.
