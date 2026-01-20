"use strict";

export function renderResult(object, container) {
  const paragraph = document.createElement("p");

  paragraph.textContent = `You ${object.message} your number was ${object.data.userNumber} and the lottery number was ${object.data.randomNumber}`;

  container.appendChild(paragraph);
}

export function renderHistory(arr, container) {
  const paragraph = document.createElement("p");

  const texto = arr
    .map((obj, index) => {
      return `Apuesta número ${index + 1} | Result : ${
        obj.message
      } | Your Number: ${obj.data.userNumber} | The lottery Number: ${
        obj.data.randomNumber
      }`;
    })
    .join("<br>");

  paragraph.innerHTML = texto;

  container.appendChild(paragraph);
}

export function errorValidate() {
  return `Debe ingresar un número del 1 al 10`;
}

export function cleanScreen(container) {
  container.textContent = "";
}
