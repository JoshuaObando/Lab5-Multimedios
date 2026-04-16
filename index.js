


//  querySelector en lugar de getElementById 
const inputTarea    = document.querySelector("#inputTarea");
const btnAgregar    = document.querySelector("#btnAgregar");
const listaTareas   = document.querySelector("#listaTareas");
const contadorEl    = document.querySelector("#contador");
const mensajeError  = document.querySelector("#mensajeError");
const estadoVacio   = document.querySelector("#estadoVacio");



// Array que representa las tareas 
let tareas = [];



function actualizarContador() {
  const pendientes = tareas.filter(t => !t.completada).length;

  // Se modifica el textContent del elemento contador 
  contadorEl.textContent = pendientes;

  // Animación visual al cambiar
  contadorEl.classList.remove("bump");
  // Forzar reflow para que la animación se reinicie
  void contadorEl.offsetWidth;
  contadorEl.classList.add("bump");
}



function actualizarEstadoVacio() {
  if (tareas.length === 0) {
    
    estadoVacio.classList.remove("hidden");
  } else {
    estadoVacio.classList.add("hidden");
  }
}



function mostrarError(mensaje) {
  mensajeError.textContent = "⚠ " + mensaje;
  mensajeError.classList.remove("hidden");

  
  inputTarea.classList.add("error");

  setTimeout(() => {
    mensajeError.classList.add("hidden");
    inputTarea.classList.remove("error");
  }, 3000);
}



function agregarTarea() {
  // Obtener el valor del input y eliminamos espacios en blanco
  const texto = inputTarea.value.trim();

  
  if (texto === "") {
    mostrarError("No puedes agregar una tarea vacía o con solo espacios.");
    inputTarea.focus();
    return; // salir de la función sin agregar nada
  }

  // Se crea el objeto tarea
  const nuevaTarea = {
    id:          Date.now(),   // ID único 
    texto:       texto,
    completada:  false
  };

  // Añadimos al array de estado
  tareas.push(nuevaTarea);

  // Creamos el elemento en el DOM
  crearElementoTarea(nuevaTarea);

  
  inputTarea.value = "";
  inputTarea.focus();

  // Actualizar contador y estado vacío
  actualizarContador();
  actualizarEstadoVacio();
}


// Crear elemento de tarea en el DOM 
function crearElementoTarea(tarea) {
  // forma moderna de crear nodos DOM
  const li = document.createElement("li");
  li.classList.add("task-item");

  // 
  li.setAttribute("data-id", tarea.id);

  // 
  if (tarea.completada) {
    li.classList.add("completada");
  }

 
  const checkBtn = document.createElement("button");
  checkBtn.classList.add("task-check");
  checkBtn.setAttribute("aria-label", "Marcar como completada");
  checkBtn.textContent = tarea.completada ? "✓" : "";

  // marcar y desmarcar completada
  checkBtn.addEventListener("click", () => {
    toggleCompletada(tarea.id, li, checkBtn);
  });

 
  const span = document.createElement("span");
  span.classList.add("task-text");

  span.textContent = tarea.texto;


  const btnEliminar = document.createElement("button");
  btnEliminar.classList.add("btn-delete");
  btnEliminar.setAttribute("aria-label", "Eliminar tarea");
  btnEliminar.textContent = "×";

  // eliminar tarea
  btnEliminar.addEventListener("click", () => {
    eliminarTarea(tarea.id, li);
  });

 
  li.appendChild(checkBtn);
  li.appendChild(span);
  li.appendChild(btnEliminar);

  // Insertar al inicio de la lista
  listaTareas.prepend(li);
}



function toggleCompletada(id, elementoLi, checkBtn) {
  // Encontar la tarea en el array
  const tarea = tareas.find(t => t.id === id);
  if (!tarea) return;


  tarea.completada = !tarea.completada;

  elementoLi.classList.toggle("completada");

  checkBtn.textContent = tarea.completada ? "✓" : "";

  // Actualzir el contador
  actualizarContador();
}



function eliminarTarea(id, elementoLi) {

  tareas = tareas.filter(t => t.id !== id);

  // Animación de salida antes de remover del DOM
  elementoLi.style.opacity = "0";
  elementoLi.style.transform = "translateX(20px)";

  // Después de la transición, se remueve el nodo del DOM
  setTimeout(() => {

    elementoLi.remove();

    // Se actualiz e contador y estado vacío
    actualizarContador();
    actualizarEstadoVacio();
  }, 250);
}



btnAgregar.addEventListener("click", agregarTarea);

// Enter en el input también agrega la tarea
inputTarea.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") {
    agregarTarea();
  }
});

// Limpiar error visual
inputTarea.addEventListener("input", () => {
  if (inputTarea.classList.contains("error")) {
    inputTarea.classList.remove("error");
    mensajeError.classList.add("hidden");
  }
});



actualizarContador();
actualizarEstadoVacio();