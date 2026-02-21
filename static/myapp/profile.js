// Profile Page JavaScript
console.log("Сторінка профілю");

document.addEventListener("DOMContentLoaded", function () {
  const profileButton = document.querySelector("button");

  if (profileButton) {
    profileButton.addEventListener("click", function () {
      console.log("Кнопка профілю натиснута!");
      alert("Ви натиснули кнопку на сторінці профілю!");
    });
  }
});
