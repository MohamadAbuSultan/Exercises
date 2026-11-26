# Exercise 2 — Add Tax

## 📝 Problem Statement

Write a function `addTax(prices)` that takes an array of prices and returns a **new array with each price increased by 10%**.

---

## 📥 Input

```js
const prices = [10, 20, 30, 40];
```

---

## ⚙️ Constraints

- ❌ Do **not** use `for` or `while` loops.
- ❌ Do **not** use `filter()`.
- ✅ Use `map()` to transform each price.

---

## 📤 Expected Output

```js
[11, 22, 33, 44]
```

---

## 💡 Hint

A 10% increase can be expressed in two equivalent ways:

```
price * 1.1
price + price * 0.1
```

Use `Array.prototype.map()` to apply the same transformation to every element.
