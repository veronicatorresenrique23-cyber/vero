// script.js
document.getElementById("formularioTrabajo").addEventListener("submit", function(event) {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const rol = document.getElementById("rol").value;
  const tarea = document.getElementById("tarea").value.trim();

  if (!nombre || !rol || !tarea) {
    alert("Por favor, completa todos los campos obligatorios.");
    return;
  }

  alert("Tarea registrada correctamente.");
  this.reset();
});

