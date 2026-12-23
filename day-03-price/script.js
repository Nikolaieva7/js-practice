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

function formatPrice(value) {
  if (value === null) {
    return "Ціна за запитом";
  }

  if (value === 0) {
    return "Безкоштовно";
  }

  if (Number.isInteger(value)) {
    return `${value} грн`;
  }

  const text = value.toFixed(2).replace(".", ",");
  return `${text} грн`;
}

console.log(formatPrice(150)); // 150 грн
console.log(formatPrice(99.9)); // 99,90 грн
console.log(formatPrice(0)); // Безкоштовно
console.log(formatPrice(null)); // Ціна за запитом
console.log(formatPrice(parsePrice("20,5"))); // 20,50 грн
console.log(formatPrice(parsePrice("Luna"))); // Ціна за запитом

//елементи
const priceInput = document.getElementById("price");
const resultOutput = document.getElementById("result");
const discountInput = document.getElementById("discount");
const finalOutput = document.getElementById("final");

function updatePrice() {
  //ціна
  const priceValue = priceInput.value;
  const parsedPrice = parsePrice(priceValue);
  resultOutput.textContent = formatPrice(parsedPrice);

  const discountValue = discountInput.value;
  const parsedDiscount = parseDiscount(discountValue);
  const finalPrice = getFinalPrice(parsedPrice, parsedDiscount);
  finalOutput.textContent = formatPrice(finalPrice);
}

priceInput.addEventListener("input", updatePrice);
discountInput.addEventListener("input", updatePrice);

function formatTotal(total) {
  if (total === null) {
    return "Сума невідома";
  }

  const text = total.toFixed(2).replace(".", ",");
  return `${text} грн`;
}
console.log(formatTotal(12.5));
console.log(formatTotal(null));

function parseDiscount(value) {
  const cleanValue = value.trim();
  if (cleanValue === "") {
    return null;
  }

  const withDot = cleanValue.replace(",", ".");
  const discount = Number(withDot);
  if (Number.isNaN(discount) || discount < 0 || discount > 100) {
    return null;
  }

  return discount;
}

console.log(parseDiscount("20")); // 20
console.log(parseDiscount("0")); // 0
console.log(parseDiscount("100")); // 100
console.log(parseDiscount("150")); //null
console.log(parseDiscount("-5")); // null
console.log(parseDiscount("Luna")); // null
console.log(parseDiscount("")); // null
console.log(parseDiscount("12,5")); // 12.5

function getFinalPrice(price, discount) {
  if (price === null || discount === null) {
    return null;
  }

  const discountAmount = (price * discount) / 100;
  const finalPrice = price - discountAmount;

  return finalPrice;
}

console.log(getFinalPrice(150, 20)); // 120
console.log(getFinalPrice(150, 0)); // 150
console.log(getFinalPrice(150, 100)); // 0
console.log(getFinalPrice(200, 12.5)); //175
console.log(getFinalPrice(null, 20)); // null
console.log(getFinalPrice(150, null)); // null
