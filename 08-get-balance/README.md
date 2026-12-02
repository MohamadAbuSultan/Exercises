# Exercise 8 — Get Balance

## 📝 Problem Statement

Write a function `getBalance(transactions)` that takes an array of transactions and returns the **final balance**. Income increases the balance, while expenses decrease it.

---

## 📥 Input

```js
const transactions = [
  { type: "income", amount: 1000 },
  { type: "expense", amount: 200 },
  { type: "income", amount: 500 },
  { type: "expense", amount: 100 }
];
```

---

## ⚙️ Constraints

- ✅ Use `reduce()` to calculate the balance.
- ❌ Do **not** use `map()` or loops.

---

## 📤 Expected Output

```js
1200
```

---

## 💡 Hint

Use the transaction type to decide whether to add or subtract its amount from the accumulated balance.

```js
total + (item.type === "income" ? item.amount : -item.amount)
```

---

## 🤔 Think About It

Why is `reduce()` more suitable than `map()` for this task?

> `reduce()` is suitable because the goal is to combine all transactions into one final balance. `map()` transforms each transaction separately and returns an array; it does not accumulate them into a single value.
