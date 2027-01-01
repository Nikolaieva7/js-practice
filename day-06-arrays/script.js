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

function countWeeks(price, perWeek) {
  let saved = 0;
  let weeks = 0;

  while (saved < price) {
    saved += perWeek;
    weeks += 1;
  }

  return weeks;
}

console.log(countWeeks(500, 200)); // 3
console.log(countWeeks(400, 200)); // 2
console.log(countWeeks(0, 200)); // 0

const fruitPrices = { apple: 40, pear: 60 }; // ціни на фрукти
const fruitKey = "pear";

console.log(fruitKey); //  pear
console.log(fruitPrices.pear); //  60
console.log(fruitPrices[fruitKey]); //  60

function getTotalStock(products) {
  let total = 0;
  for (const key in products) {
    total += products[key];
  }
  return total;
}

console.log(getTotalStock({ bread: 5, cheese: 0, milk: 12 })); // 17
console.log(getTotalStock({ apple: 3 })); // 3
console.log(getTotalStock({})); // 0

function countDays(stock, soldPerDay) {
  let left = stock;
  let days = 0;

  while (left > 0) {
    left -= soldPerDay;
    days += 1;
  }
  return days;
}

console.log("Днів: " + countDays(10, 4));

function countItems(freeFrom, price) {
  let total = 0;
  let items = 0;

  while (total < freeFrom) {
    total += price;
    items += 1;
  }

  return items;
}
console.log("Товарів: " + countItems(1000, 300)); // Товарів: 4

const warehouse = { tea: 12, coffee: 5, cocoa: 8 };

function getStockTotal(stock) {
  let total = 0;
  for (const key in stock) {
    total += stock[key];
  }
  return total;
}

console.log("Усього на складі: " + getStockTotal(warehouse)); // 25

function getCartSum(cart) {
  let sum = 0;

  for (const key in cart) {
    sum += cart[key];
  }
  return sum;
}

const myCart = { bread: 30, milk: 45, cheese: 120 };

console.log("Сума: " + getCartSum(myCart));

//push, includes

function addToFavorites(favorites, product) {
  if (favorites.includes(product)) {
    return "Уже в обраному: " + product;
  }

  favorites.push(product);
  return "Додано: " + product;
}

const myFavorites = ["чай", "кава"];

console.log(addToFavorites(myFavorites, "какао")); // Додано: какао
console.log(addToFavorites(myFavorites, "чай")); // Уже в обраному: чай
console.log("Обране: " + myFavorites.join(", ")); // Обране: чай, кава, какао

//forEach
const catalog = [
  { name: "чай", price: 80 },
  { name: "кава", price: 250 },
];

function showItem(item) {
  console.log(item.name + ": " + item.price + " грн");
}

catalog.forEach(showItem);

// передбачення:
// чай: 80 грн
// кава: 250 грн

//forEach =>
