"use strict";

const tareasInput = document.getElementById("tareas");
const listaTareas = document.getElementById("lista-tareas");
const result = document.getElementById("result");
const arrayTareas = [];

function agregar() {
    listaTareas.innerHTML = "";

  if (tareasInput.value === "") {
    result.innerHTML = `Por favor ingrese una tarea para poder agregar`;
  } else {
    arrayTareas.push(tareasInput.value);
    tareasInput.value = "";
   
    arrayTareas.forEach((tarea)=>{

        listaTareas.innerHTML +=  `<div>${tarea}</div>`;
    });

}
listaTareas.innerHTML += `<p>Hay un total de ${arrayTareas.length} tareas</p>`;


}
