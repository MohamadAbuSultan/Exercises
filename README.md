# 📚 JavaScript Array Methods Exercises

A collection of exercises to practice core JavaScript array methods: `filter()`, `map()`, `reduce()`, and `sort()`.

---

## 🗂️ Exercise Index

| # | Folder | Topic | Method(s) Used | Expected Output |
|---|--------|-------|----------------|-----------------|
| 1 | [`01-get-even-numbers`](./01-get-even-numbers/) | Filter even numbers | `filter()` | `[2, 4, 6]` |
| 2 | [`02-add-tax`](./02-add-tax/) | Apply 10% price increase | `map()` | `[11, 22, 33, 44]` |
| 3 | [`03-get-user-names`](./03-get-user-names/) | Extract names from objects | `map()` | `["Ali", "Sara", "Omar"]` |
| 4 | [`04-get-adult-names`](./04-get-adult-names/) | Filter adults, then get names | `filter()` + `map()` | `["Sara", "Lina"]` |
| 5 | [`05-get-affordable-products`](./05-get-affordable-products/) | Find in-stock products priced at $500 or less | `filter()` + `map()` | `["Keyboard", "Monitor"]` |
| 6 | [`06-get-expensive-orders`](./06-get-expensive-orders/) | Find orders totaling $500 or more | `filter()` + `map()` | `["Laptop", "Monitor"]` |
| 7 | [`07-get-cart-total`](./07-get-cart-total/) | Calculate the total price of all cart items | `reduce()` | `1350` |
| 8 | [`08-get-balance`](./08-get-balance/) | Calculate the final balance from income and expenses | `reduce()` | `1200` |
| 9 | [`09-get-passing-students`](./09-get-passing-students/) | Find passing students and return their names | `filter()` + `map()` | `["Ali", "Sara", "Lina"]` |
| 10 | [`10-get-sorted-product-names`](./10-get-sorted-product-names/) | Sort products by price and return their names | `sort()` + `map()` | `["Mouse", "Keyboard", "Monitor", "Laptop"]` |

---

## 📋 Exercises Overview

### Exercise 1 — Get Even Numbers
- **Folder:** [`01-get-even-numbers`](./01-get-even-numbers/)
- **Input:** `[1, 2, 3, 4, 5, 6]`
- **Goal:** Return only even numbers.
- **Constraint:** No `for` or `while` loops.
- **Expected Output:** `[2, 4, 6]`

---

### Exercise 2 — Add Tax
- **Folder:** [`02-add-tax`](./02-add-tax/)
- **Input:** `[10, 20, 30, 40]`
- **Goal:** Return a new array with each price increased by 10%.
- **Constraint:** No `for` loops or `filter()`.
- **Expected Output:** `[11, 22, 33, 44]`

---

### Exercise 3 — Get User Names
- **Folder:** [`03-get-user-names`](./03-get-user-names/)
- **Input:** Array of `{ name, age }` objects.
- **Goal:** Extract and return only the names.
- **Constraint:** Use `map()`, not `Map` (the data structure).
- **Expected Output:** `["Ali", "Sara", "Omar"]`

---

### Exercise 4 — Get Adult Names
- **Folder:** [`04-get-adult-names`](./04-get-adult-names/)
- **Input:** Array of `{ name, age }` objects with mixed ages.
- **Goal:** Return names of users aged 18 or older.
- **Constraint:** No `for` loops; use `filter()` and `map()` as a pipeline.
- **Expected Output:** `["Sara", "Lina"]`

---

### Exercise 5 — Get Affordable Products
- **Folder:** [`05-get-affordable-products`](./05-get-affordable-products/)
- **Input:** Array of `{ name, price, inStock }` product objects.
- **Goal:** Return names of products that are in stock and priced at $500 or less.
- **Constraint:** Use `filter()` and `map()` as a pipeline.
- **Expected Output:** `["Keyboard", "Monitor"]`

---

### Exercise 6 — Get Expensive Orders
- **Folder:** [`06-get-expensive-orders`](./06-get-expensive-orders/)
- **Input:** Array of `{ product, price, quantity }` order objects.
- **Goal:** Return product names for orders whose total (`price * quantity`) is at least $500.
- **Constraint:** Use `filter()` and `map()` as a pipeline.
- **Expected Output:** `["Laptop", "Monitor"]`

---

### Exercise 7 — Get Cart Total
- **Folder:** [`07-get-cart-total`](./07-get-cart-total/)
- **Input:** Array of `{ product, price, quantity }` cart items.
- **Goal:** Calculate and return the total price of all items (`price * quantity`).
- **Constraint:** Use `reduce()` only; do not use `map()` or `for` loops.
- **Expected Output:** `1350`

---

### Exercise 8 — Get Balance
- **Folder:** [`08-get-balance`](./08-get-balance/)
- **Input:** Array of `{ type, amount }` transactions.
- **Goal:** Return the final balance by adding income and subtracting expenses.
- **Constraint:** Use `reduce()` only.
- **Expected Output:** `1200`

---

### Exercise 9 — Get Passing Students
- **Folder:** [`09-get-passing-students`](./09-get-passing-students/)
- **Input:** Array of `{ name, grade }` student objects.
- **Goal:** Return names of students with a grade of 60 or higher.
- **Constraint:** Use `filter()` and `map()`; do not modify the input array.
- **Expected Output:** `["Ali", "Sara", "Lina"]`

---

### Exercise 10 — Get Sorted Product Names
- **Folder:** [`10-get-sorted-product-names`](./10-get-sorted-product-names/)
- **Input:** Array of `{ name, price }` product objects.
- **Goal:** Return product names ordered by price from lowest to highest.
- **Constraint:** Use `sort()` and `map()`; do not modify the input array.
- **Expected Output:** `["Mouse", "Keyboard", "Monitor", "Laptop"]`

---

## 🧠 Key Concepts

| Method | Purpose | Returns |
|--------|---------|---------|
| `filter(fn)` | Keep elements where `fn` returns `true` | New (shorter) array |
| `map(fn)` | Transform every element using `fn` | New array of same length |
| `reduce(fn, initialValue)` | Accumulate array elements into one result | A single value |
| `sort(compareFn)` | Order array elements using a comparison function | The sorted array (mutates the original) |

> **Pipeline pattern:** `filter()` first to narrow the data, then `map()` to transform it.

---

## 📝 Lessons Learned

See [`MISTAKES.md`](./MISTAKES.md) for documented lessons and common pitfalls encountered during these exercises.
