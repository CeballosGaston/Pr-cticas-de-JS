"use strict";


export function renderResult(container, object) {
  const paragraph = document.createElement("p");

  paragraph.textContent = `${object.data.number} : ${object.data.result}`;
  container.appendChild(paragraph);
}
