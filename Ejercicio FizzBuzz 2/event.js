"use strict";

import { fizzBuzz } from "./fizbuzz.js";
import { renderResult } from "./dom.js";

const input = document.getElementById("number");
const button = document.getElementById("button");
const result = document.getElementById("result");

button.addEventListener("click", () => {
  try {
    const response = fizzBuzz(input.value);
    renderResult(result, response);
  } catch (error) {
    console.error(error);
  }
});
