const numbers = [1, 2, 3, 4, 5, 6];

function getEvenNumbers(numbers) {
  const evenNumbers = numbers.filter((num) => num % 2 === 0);
  return evenNumbers;
}

console.log(getEvenNumbers(numbers)); // → [2, 4, 6]
