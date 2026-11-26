# Exercise 5 — Get Affordable Products

## 📝 Problem Statement

Write a function `getAffordableProducts(products)` that takes an array of products and returns **the names of products that are in stock and priced at $500 or less**.

---

## 📥 Input

```js
const products = [
  { name: "Laptop", price: 1000, inStock: true },
  { name: "Mouse", price: 50, inStock: false },
  { name: "Keyboard", price: 100, inStock: true },
  { name: "Monitor", price: 500, inStock: true }
];
```

---

## ⚙️ Constraints

- ✅ Pass the products array to the function.
- ✅ Use `filter()` to check both conditions and `map()` to return product names.

---

## 📤 Expected Output

```js
["Keyboard", "Monitor"]
```

---

## 💡 Hint

Combine the in-stock and price checks with `&&` inside the `filter()` callback, then map each matching product to its name.
