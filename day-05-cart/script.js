const qtyInput = document.querySelector("#qty");
const addButton = document.querySelector("#add");
const cartOutput = document.querySelector("#cart");

function addToCart() {
  const qty = qtyInput.value.trim();
  if (qty === "") {
    cartOutput.textContent = "Введіть кількість";
  } else {
    cartOutput.textContent = `У кошику: ${qty} шт.`;
    qtyInput.value = "";
  }
}

addButton.addEventListener("click", addToCart);
