# 🧠 Mistakes & Lessons Learned

A personal log of key misconceptions and insights discovered while working through these array method exercises.

---

## ❌ Mistake 1 — Confusing `Map` (data structure) with `map()` (array method)

**Encountered in:** [Exercise 3 – Get User Names](./03-get-user-names/)

### What I confused
JavaScript has two completely different things named "Map":

| Thing | What it is | Example |
|-------|-----------|---------|
| `new Map()` | A **data structure** that stores key-value pairs | `new Map([["name", "Ali"]])` |
| `Array.prototype.map()` | An **array method** that transforms every element | `users.map(u => u.name)` |

### The Fix
To extract names from an array of objects, use `Array.prototype.map()`:

```js
const names = users.map((user) => user.name);
// → ["Ali", "Sara", "Omar"]
```

`new Map()` is for dictionary-like lookups, **not** for iterating over arrays.

---

## ❌ Mistake 2 — Using a `for` loop instead of `filter()`

**Encountered in:** [Exercise 1 – Get Even Numbers](./01-get-even-numbers/)

### What I did
```js
// ❌ Manual loop — verbose and imperative
function getEvenNumbers(numbers) {
  const result = [];
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) result.push(numbers[i]);
  }
  return result;
}
```

### The Fix
`filter()` is purpose-built for keeping elements that match a condition:

```js
// ✅ Clean and declarative
function getEvenNumbers(numbers) {
  return numbers.filter((num) => num % 2 === 0);
}
```

**Rule of thumb:** whenever you find yourself pushing to an empty array inside a loop based on a condition → use `filter()`.

---

## ❌ Mistake 3 — Unclear mental model for percentage increase with `map()`

**Encountered in:** [Exercise 2 – Add Tax](./02-add-tax/)

### The confusion
Two equivalent formulas for a 10% increase that look different at first:

```js
price * 1.1          // multiply by 1.1 (1 + 0.1)
price + price * 0.1  // original + 10% of original
```

Both are correct. The cleanest `map()` form:

```js
// ✅ Most readable
prices.map((price) => price * 1.1);

// ✅ Also valid (explicit breakdown)
prices.map((price) => price + price * 0.1);

// ✅ Also valid (fraction form used in solution)
prices.map((price) => price * (10 / 100) + price);
```

**Lesson:** `price * 1.1` is the shortest and most idiomatic. All three produce the same result — pick the one that makes your intent clearest.

---

## ❌ Mistake 4 — Not recognising the `filter()` → `map()` pipeline pattern

**Encountered in:** [Exercise 4 – Get Adult Names](./04-get-adult-names/)

### The mental block
I tried to do filtering and transformation in a single step, which made the logic tangled.

### The Fix: Two-Stage Pipeline

**Stage 1 — Filter** (narrow the data):
```js
const adults = users.filter((user) => user.age >= 18);
// → [{ name: "Sara", age: 25 }, { name: "Lina", age: 30 }]
```

**Stage 2 — Map** (transform the result):
```js
const names = adults.map((user) => user.name);
// → ["Sara", "Lina"]
```

**Combined as a chain:**
```js
const names = users
  .filter((user) => user.age >= 18)
  .map((user) => user.name);
```

**Key insight:** `filter()` reduces the array; `map()` reshapes it. They compose naturally because `filter()` returns a new array that `map()` can immediately operate on.

---

## ❌ Mistake 5 — Checking only one condition in `filter()`

**Encountered in:** [Exercise 5 – Get Affordable Products](./05-get-affordable-products/)

### The mistake
Filtering only by price would also include an affordable product that is out of stock. Both requirements must be true.

### The Fix
Combine the conditions with `&&` in the `filter()` callback:

```js
products
  .filter((product) => product.inStock === true && product.price <= 500)
  .map((product) => product.name);
```

**Lesson:** `&&` ensures an item passes only when it satisfies every required condition.

---

## ❌ Mistake 6 — Hard-coding the input instead of accepting an array parameter

**Encountered in:** [Exercises 5 and 6](./05-get-affordable-products/)

### The mistake
Using the outer `products` or `orders` array directly inside a function ties it to one specific input and makes it harder to reuse.

### The Fix
Accept the array as an explicit function parameter:

```js
function getAffordableProducts(products) {
  return products
    .filter((product) => product.inStock === true && product.price <= 500)
    .map((product) => product.name);
}
```

**Lesson:** Pass the data a function needs as parameters so it can work with different arrays.

---

## ❌ Mistake 7 — Naming a callback parameter after a computed value

**Encountered in:** [Exercise 6 – Get Expensive Orders](./06-get-expensive-orders/)

### The mistake
Naming the `filter()` callback parameter `total` is misleading when the callback receives an entire order object, not its total.

### The Fix
Name the parameter `order` to reflect the value passed to the callback:

```js
orders
  .filter((order) => order.price * order.quantity >= 500)
  .map((order) => order.product);
```

**Lesson:** Use clear callback parameter names that describe each array element; the expression `order.price * order.quantity` computes its total.
