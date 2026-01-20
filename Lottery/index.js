"use strict";

import {
  validate,
  randomNumber,
  winCheck,
  pushToHistory,
} from "./lotteryLogic.js";
import {
  renderResult,
  renderHistory,
  errorValidate,
  cleanScreen,
} from "./dom.js";
import { lotteryHistory } from "./lotteryHistory.js";

const inputNumber = document.getElementById("input-number");
const buttonPlay = document.getElementById("button-play");
const buttonHistory = document.getElementById("button-history");
const resultContainer = document.getElementById("result-container");

buttonPlay.addEventListener("click", () => {
  try {
    if (!validate(inputNumber.value))
      return (resultContainer.innerHTML = errorValidate());

    let lotteryNum = randomNumber();

    let result = winCheck(lotteryNum, Number(inputNumber.value));

    pushToHistory(result);
    cleanScreen(resultContainer);
    renderResult(result, resultContainer);
  } catch (error) {
    console.error("Unexpected error:", error);
    resultContainer.innerHTML = `Ocurrió un error inesperado.`;
  }
});

buttonHistory.addEventListener("click", () => {
  try {
    renderHistory(lotteryHistory, resultContainer);
  } catch (error) {
    console.error("Unexpected error:", error);
    resultContainer.innerHTML = `Ocurrió un error inesperado.`;
  }
});
