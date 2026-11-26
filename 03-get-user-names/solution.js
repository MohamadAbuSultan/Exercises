const users = [
  { name: "Ali", age: 20 },
  { name: "Sara", age: 25 },
  { name: "Omar", age: 30 },
];

function getUserNames(users) {
  const names = users.map((user) => user.name);
  return names;
}

console.log(getUserNames(users)); // → ["Ali", "Sara", "Omar"]
