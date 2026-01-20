"use strict";

export function fizzBuzz(value) {
  const number = Number(value);

  if (value.trim() === "" || isNaN(number)) {
    return {
      status: "error",
      message: "Not a number",
      data: {
        number: "Not a Number",
        result: null,
      },
    };
  }

  let result = "";

  if (number % 3 === 0) result += "Fizz";
  if (number % 5 === 0) result += "Buzz";
  if (result === "") result = number;

  return {
    status: "ok",
    message: "Sucess",
    data: {
      number: number,
      result: result,
    },
  };
}
