const users = [
  { name: "Ali", age: 17 },
  { name: "Sara", age: 25 },
  { name: "Omar", age: 15 },
  { name: "Lina", age: 30 },
];

function getAdultNames(users) {
  const adults = users.filter((user) => user.age >= 18);
  return adults.map((user) => user.name);
}

console.log(getAdultNames(users)); // → ["Sara", "Lina"]
