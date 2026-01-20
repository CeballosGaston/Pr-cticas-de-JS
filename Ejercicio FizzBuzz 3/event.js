import { fizzbuzz } from "./fizzbuzz.js";
import { renderResult } from "./dom.js";

const inputNumber = document.getElementById("input-number");
const button = document.getElementById("button");
const response = document.getElementById("response");

button.addEventListener("click", () => {
  try {
    const result = fizzbuzz(inputNumber.value);
    renderResult(response, result);
  } catch (error) {
    console.error(error);
  }
});
