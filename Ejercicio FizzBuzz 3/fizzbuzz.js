"use strict";

import { history } from "./history.js";

export function fizzbuzz(value) {
  const number = Number(value);

  if (value.trim() === "" || isNaN(number)) {
    let object = {
      status: "error",
      message: "Not a Number",
      data: {
        number: "Not a Number",
        result: null,
      },
    };
    history.push(object);
    return object;
  }

  let result = "";

  if (number % 5 === 0 && number % 3 === 0) {
    result = "FizzBuzz";
  } else if (number % 5 === 0) {
    result = "Buzz";
  } else if (number % 3 === 0) {
    result = "Fizz";
  } else if (result === "") {
    result = number;
  }

  let object = {
    status: "sucess",
    message: "Sucess",
    data: {
      number: number,
      result: result,
    },
  };

  history.push(object);
  return object;
}
