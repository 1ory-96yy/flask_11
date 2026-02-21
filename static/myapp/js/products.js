// Products Page JavaScript
console.log("Сторінка товарів");

document.addEventListener("DOMContentLoaded", function () {
  const addToCartButtons = document.querySelectorAll(".add-to-cart");

  addToCartButtons.forEach((button) => {
    button.addEventListener("click", function () {
      alert("Товар додано в кошик!");
    });
  });
});
