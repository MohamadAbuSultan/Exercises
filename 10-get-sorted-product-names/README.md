# Exercise 10 — Get Sorted Product Names

## 📝 Problem Statement

Write a function `getSortedProductNames(products)` that takes an array of products and returns **a new array containing product names sorted by price from lowest to highest**.

---

## 📥 Input

```js
const products = [
  { name: "Laptop", price: 1000 },
  { name: "Mouse", price: 50 },
  { name: "Monitor", price: 500 },
  { name: "Keyboard", price: 100 }
];
```

---

## ⚙️ Constraints

- ✅ Use `sort()` to order products by price and `map()` to return product names.
- ✅ Do not modify the input array.

---

## 📤 Expected Output

```js
["Mouse", "Keyboard", "Monitor", "Laptop"]
```

---

## 💡 Hint

The `sort()` callback receives two products. Return `a.price - b.price` to sort in ascending price order. Since `sort()` mutates its array, sort a copy of `products`.
