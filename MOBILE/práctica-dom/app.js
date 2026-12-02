const titulo = document.getElementById("titulo");
const aviso = document.querySelector(".aviso");

if (titulo) {
    console.log(titulo.textContent);
}

const tareas = document.querySelectorAll(".tarea");

tareas.forEach((tarea, indice) => {
    console.log(indice, tarea.textContent);
});

const textos = Array.from(tareas, t => t.textContent);

console.log(textos);

const tareasHtml = document.getElementsByClassName("tarea");

console.log(tareasHtml);

const elemento = document.querySelector(".tarea");
const padre = elemento.closest(".tarea");
console.log("El padre de la tarea es: ", padre);

const hijos = document.querySelector("main").children;
console.log("Hijos: ",hijos);

const hijo = document.querySelector("#lista").firstElementChild;
console.log(hijo.textContent);

const estatico = document.querySelectorAll(".item");
const dinamico = document.getElementsByClassName("item");

console.log("Antes estatico: ", estatico.length);
console.log("Antes dinamico: ", dinamico.length);

// Agregamos un elemento nuevo
const nuevo = document.createElement("p");
nuevo.className = "item";
nuevo.textContent = "Elemento 3";
document.getElementById("contenedor").appendChild(nuevo);

console.log("Después estatico: ", estatico.length);
console.log("Después dinamico: ", dinamico.length);

const entrada = "<strong>Aprender DOM</strong>";

const texto = document.querySelector("#textoU");
texto.innerHTML = entrada;
const campo = document.querySelector("#username");
if(campo) campo.value = "Aprendiz";

const tarea = document.querySelector(".tarea");
tarea.classList.add("destacada");
tarea.classList.remove("destacada:");
tarea.classList.toggle("hecha", true);
console.log(tarea.classList.contains("destacada"));

const tarea2 = document.querySelector(".tarea");
tarea.dataset.id = "42";
tarea.setAttribute("title", "Tarea de práctica");
console.log(tarea.dataset.id);
console.log(tarea.getAttribute("title"));

const lista = document.querySelector("#lista");
const item = document.createElement("li");
item.classList.add("tarea");
item.textContent = "Construir DOM";
lista.append(item);

item.remove();

// practica 2
// 1. cambiar titulo sin INNERHTML -- mis tareas

titulo.textContent = "Planificación de tareas";

// 2. agregar 3 tareas nuevas con FOrEach
const nuevas = ["Construir una interfaz", "Manejar eventos", "Validar formularios"];

nuevas.forEach((texto) => {
  const item = document.createElement("li");
  item.classList.add("tarea");
  item.textContent = texto;
  lista.append(item);
});

// 3. agregar una clase "hecha" a la primera tarea
tareas[0].classList.add("hecha");

// 4. eliminar la utima tarea
lista.lastElementChild.remove();
