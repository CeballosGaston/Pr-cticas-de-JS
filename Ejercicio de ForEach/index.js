const array = ["perro", "gato", "canario", "dromedario", "osito"];

const showAnimals = () => {
  const ul = document.getElementById("list");

  array.forEach((pet, index) => {
    const li = document.createElement("li");
    li.textContent = `El animal en la posición ${index + 1} es ${pet}`;

    ul.appendChild(li);
  });
};

showAnimals(array);
