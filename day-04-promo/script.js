const promoInput = document.querySelector("#promo");
const messageOutput = document.querySelector("#message");

function checkPromo() {
  const code = promoInput.value.trim();

  if (code === "SALE10") {
    messageOutput.textContent = "Промокод прийнято";
  } else {
    messageOutput.textContent = "Промокод не знайдено";
  }
}

promoInput.addEventListener("input", checkPromo);
