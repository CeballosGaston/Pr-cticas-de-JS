"use strict";

let cuenta = 0;
const numero = document.getElementById("number");
const result = document.getElementById("result");
const botonRestar = document.getElementById("restar");
const botonSumar = document.getElementById("sumar");
function actualizar() {
  numero.innerHTML = cuenta;
}
actualizar();

function aviso() {
  if (cuenta === 10) {
    result.innerHTML = `Has llegado a diez`;
    result.classList.add("result");
    botonRestar.disabled = true;
    botonSumar.disabled = true;
  } else {
    result.innerHTML = ``;
    result.classList.remove("result");
    botonRestar.disabled = false;
    botonSumar.disabled = false;
  }
}

result.classList.remove("result");

function restar() {
  if (cuenta > 0) {
    cuenta -= 1;
    actualizar();
  }
}

function sumar() {
  if (cuenta < 10) {
    cuenta += 1;
    actualizar();
  }
  aviso();
}
