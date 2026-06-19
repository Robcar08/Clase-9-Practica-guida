let tareas = [];

const btnAgregar = document.getElementById("btnAgregar");
const prioridad = document.getElementById("prioridad");
const txtTarea = document.getElementById("txtTarea");
const listaTareas = document.getElementById("listaTareas");
const contador = document.getElementById("contador");

btnAgregar.addEventListener("click", agregarTarea);

function agregarTarea() {
  const nombreTarea = txtTarea.value.trim();
  const prioridadTarea = prioridad.value;

  
  if (nombreTarea == "" || prioridadTarea == "") {
    Swal.fire({
      icon: "warning",
      title: "Campos incompletos",
      text: "Debes escribir una tarea y seleccionar una prioridad.",
      confirmButtonText: "Aceptar",
    });

    return; 
  } 

 
  const tarea = {
    nombre: nombreTarea,
    prioridad: prioridadTarea,
  };

  tareas.push(tarea);

  mostrarTareas();
  limpiarFormulario();

  Swal.fire({
    icon: "success",
    title: "Tarea agregada",
    text: "La tarea se agregó correctamente.",
    confirmButtonText: "Aceptar",
  });
}

function mostrarTareas() {
  listaTareas.innerHTML = "";

  contador.textContent = tareas.length;

  tareas.forEach(function (tarea, index) {
    listaTareas.innerHTML += `
      <article class="bg-light rounded-3 p-4 d-flex justify-content-between center mt-4 col-11 mx-auto"> 

        <div> 
            <h5 class="mb-1">${tarea.nombre}</h5>
            <p class="mb-0 text-muted">Prioridad: ${tarea.prioridad}</p>
        </div>

        <div>
            <button class="btn btn-danger btn-sm" onclick="eliminarTarea(${index})">Eliminar</button>    
        </div>

      </article>`;
  });
}

function eliminarTarea(index) {
  tareas.splice(index, 1);
  mostrarTareas();

  Swal.fire({
    icon: "success",
    title: "Tarea eliminada",
    text: "La tarea se eliminó correctamente.",
    confirmButtonText: "Aceptar",
  });
}

function limpiarFormulario() {
  txtTarea.value = "";
  prioridad.value = "";
  txtTarea.focus();

}