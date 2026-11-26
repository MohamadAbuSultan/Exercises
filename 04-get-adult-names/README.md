# Exercise 4 — Get Adult Names

## 📝 Problem Statement

Write a function `getAdultNames(users)` that takes an array of user objects and returns **the names of users who are 18 years old or older**.

---

## 📥 Input

```js
const users = [
  { name: "Ali",  age: 17 },
  { name: "Sara", age: 25 },
  { name: "Omar", age: 15 },
  { name: "Lina", age: 30 },
];
```

---

## ⚙️ Constraints

- ❌ Do **not** use `for` or `while` loops.
- ✅ Use `filter()` and `map()` as a **two-stage pipeline**.

---

## 📤 Expected Output

```js
["Sara", "Lina"]
```

---

## 🔀 Two-Step Pipeline Breakdown

This problem requires **two operations** — solve them one at a time:

### Stage 1 — `filter()` → Keep only adults

```js
const adults = users.filter((user) => user.age >= 18);
// → [{ name: "Sara", age: 25 }, { name: "Lina", age: 30 }]
```

### Stage 2 — `map()` → Extract their names

```js
const names = adults.map((user) => user.name);
// → ["Sara", "Lina"]
```

### Combined (chained):

```js
const names = users
  .filter((user) => user.age >= 18)
  .map((user) => user.name);
```

> **Key insight:** `filter()` returns a new array, so you can call `.map()` directly on it. This is the **filter → map pipeline** pattern.
