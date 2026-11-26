# Exercise 1 — Get Even Numbers

## 📝 Problem Statement

Write a function `getEvenNumbers(numbers)` that takes an array of integers and returns a **new array containing only the even numbers**.

---

## 📥 Input

```js
const numbers = [1, 2, 3, 4, 5, 6];
```

---

## ⚙️ Constraints

- ❌ Do **not** use `for` or `while` loops.
- ✅ Use an appropriate array method (`filter()`).

---

## 📤 Expected Output

```js
[2, 4, 6]
```

---

## 💡 Hint

Use `Array.prototype.filter()`. It keeps every element for which the callback returns `true`.

```
filter(element => condition)
```

An even number satisfies `num % 2 === 0`.
