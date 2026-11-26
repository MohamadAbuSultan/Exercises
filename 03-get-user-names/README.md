# Exercise 3 — Get User Names

## 📝 Problem Statement

Write a function `getUserNames(users)` that takes an array of user objects and returns a **new array containing only the names**.

---

## 📥 Input

```js
const users = [
  { name: "Ali",  age: 20 },
  { name: "Sara", age: 25 },
  { name: "Omar", age: 30 },
];
```

---

## ⚙️ Constraints

- ✅ Use `Array.prototype.map()` to extract the `name` property from each object.
- ⚠️ Do **not** confuse `map()` (the array method) with `new Map()` (the key-value data structure). They are unrelated.

---

## 📤 Expected Output

```js
["Ali", "Sara", "Omar"]
```

---

## 💡 Hint

`map()` transforms every element. To extract a property from each object:

```js
array.map((item) => item.propertyName)
```
