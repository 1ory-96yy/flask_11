// Contact Page JavaScript
console.log("Сторінка контактів");

document.addEventListener("DOMContentLoaded", function () {
  const contactForm = document.querySelector("form");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      console.log("Форма контактів відправлена");
      alert("Дякуємо за ваше повідомлення! Ми скоро з вами зв'яжемося.");
      contactForm.reset();
    });
  }
});
