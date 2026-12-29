function countExpensive(prices, limit) {
  let count = 0;

  for (const price of prices) {
    if (price > limit) {
      count += 1;
    }
  }
  return count;
}
console.log(countExpensive([50, 120, 200], 100)); // 2
console.log(countExpensive([50, 120, 200], 50)); // 3
console.log(countExpensive([10, 20], 100)); // 0
console.log(countExpensive([], 100)); // 0

function countCheap(prices, limit) {
  let count = 0;

  for (const price of prices) {
    if (price < limit) {
      count += 1;
    }
  }

  return count;
}

console.log(countCheap([50, 120, 200], 100));
console.log(countCheap([50, 120, 200], 150));

const cart = [
  { name: "хліб", price: 30, quantity: 2 },
  { name: "сир", price: 120, quantity: 1 },
];

function getCartTotal(cart) {
  let total = 0;

  for (const item of cart) {
    total += item.price * item.quantity;
  }

  return total;
}


console.log(getCartTotal(cart)); // 180
console.log(getCartTotal([{ name: "молоко", price: 45, quantity: 3 }])); // 135
console.log(getCartTotal([{ name: "сік", price: 50, quantity: 0 }])); // 0
console.log(getCartTotal([])); // 0