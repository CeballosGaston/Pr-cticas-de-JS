"use strict";

import { fizzBuzz } from "./fizzbuzz.js";
import { renderResult } from "./dom.js";

const input = document.getElementById("input");
const  button = document.getElementById("button");
const result = document.getElementById("result");


button.addEventListener("click" , ()=>{
try {
    const response = fizzBuzz(input.value)
    renderResult(result, response)
} catch (error){
    console.error(error);
}
})