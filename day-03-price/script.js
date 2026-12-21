function parsePrice(value) {
  const cleaned = value.trim();
  if (cleaned === "") {
    return null;
  }

  const withDot = cleaned.replace(",", ".");
  const price = Number(withDot);
  if (Number.isNaN(price) || price < 0) {
    return null;
  }
  return price;
}

console.log(parsePrice(" 205 ")); // 205
console.log(parsePrice("20,5")); // 20.5
console.log(parsePrice("0")); // 0
console.log(parsePrice("")); // null
console.log(parsePrice("Luna")); // null
console.log(parsePrice("-10")); // null

const priceInput = document.getElementById("price");
const resultOutput = document.getElementById("result");

function updatePrice() {
  const priceValue = priceInput.value;
  const parsedPrice = parsePrice(priceValue);
  resultOutput.textContent = parsedPrice;
}

priceInput.addEventListener("input", updatePrice);
