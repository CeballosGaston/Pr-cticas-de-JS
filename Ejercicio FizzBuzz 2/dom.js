"use strict";

export function renderResult(container, object) {
  const p = document.createElement("p");

  p.textContent = `${object.data.number} : ${object.data.result}`;

  container.appendChild(p);
}
