# Exercise 9 — Get Passing Students

## 📝 Problem Statement

Write a function `getPassingStudents(students)` that takes an array of students and returns **a new array containing the names of students whose grade is 60 or higher**.

---

## 📥 Input

```js
const students = [
  { name: "Ali", grade: 85 },
  { name: "Sara", grade: 95 },
  { name: "Omar", grade: 45 },
  { name: "Lina", grade: 75 },
  { name: "Ahmad", grade: 30 }
];
```

---

## ⚙️ Constraints

- ✅ Use `filter()` to select passing students and `map()` to return their names.
- ✅ Return a new array without modifying the input array.
- ❌ Do not use `reduce()`.

---

## 📤 Expected Output

```js
["Ali", "Sara", "Lina"]
```

---

## 💡 Hint

Filter students whose `grade` is at least `60`, then map each passing student to their `name`.
