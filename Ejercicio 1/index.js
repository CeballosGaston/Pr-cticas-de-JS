"use strict";
const number = Math.floor(Math.random() * 10) + 1;
const result = document.getElementById("result");

let endGame = false;

function isNumber(num) {
  return num != "" && !isNaN(num);
}

function jugar() {
  if (endGame) return;
  const numberInput = document.getElementById("number").value;
  const numberValue = parseInt(numberInput);

  if (!isNumber(numberInput) || numberValue < 1 || numberValue > 10) {
    result.innerHTML = `Por favor ingrese un número válido`;
    result.classList.remove("result");
    result.classList.add("result-invalid");
    return;
  } else {
    if (number === numberValue) {
      result.innerHTML = `Número correcto`;
      endGame = true;
      result.classList.remove("result");
      result.classList.add("result-ok");
    } else {
      result.innerHTML = `Número incorrecto`;
    }
  }
}
