const $btn = document.querySelectorAll(".faq__question");
const $answer = document.querySelectorAll(".faq__answer");
const $img = document.querySelectorAll(".faq__img");

$btn.forEach((boton, indice) => {
  boton.addEventListener("click", () => {
    if ($answer[indice].classList.contains("activate")) {
      $img[indice].src = "assets/images/icon-plus.svg";
      $btn[indice].setAttribute("aria-expanded", "false");
    } else {
      $img[indice].src = "assets/images/icon-minus.svg";

      $btn[indice].setAttribute("aria-expanded", "true");
    }
    $answer[indice].classList.toggle("activate");

  });
});
