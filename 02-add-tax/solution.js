const prices = [10, 20, 30, 40];

function addTax(prices) {
  const add = prices.map((mult) => mult * (10 / 100) + mult);
  return add;
}

console.log(addTax(prices)); // → [11, 22, 33, 44]
