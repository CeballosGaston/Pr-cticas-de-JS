"use strict";

let endGame = false;

function isNumber(num) {
  return num != "" && !isNaN(num);
}

function jugar() {
  if (endGame) return;
  const body = document.getElementById("body");
  const numberInput = parseInt(document.getElementById("number").value);
  const result = document.getElementById("result");
  const number = Math.floor(Math.random() * 37);
  console.log(number);

  if (!isNumber(numberInput) || numberInput < 0 || numberInput > 36) {
    return (result.innerHTML = `Por favor ingrese un número del 0 al 36`);
  } else {
    if (numberInput == number) {
      result.innerHTML = `Has acertado un pleno`;
      body.classList.add("body");
      endGame = true;
    } else {
      result.innerHTML = `Le has errado`;
    
    }
  }
}
