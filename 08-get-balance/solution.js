const transactions = [
  { type: "income", amount: 1000 },
  { type: "expense", amount: 200 },
  { type: "income", amount: 500 },
  { type: "expense", amount: 100 }
];

function getBalance(transactions) {
  return transactions.reduce((total, item) => {
    return total + (item.type === "income" ? item.amount : -item.amount);
  }, 0);
}

console.log(getBalance(transactions));
