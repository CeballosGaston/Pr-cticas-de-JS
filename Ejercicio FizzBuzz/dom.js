"use strict";

export function renderResult(container, response){
    const p = document.createElement("p")
    p.textContent = `${response.data.number}: ${response.data.result}`
    container.appendChild(p)
}