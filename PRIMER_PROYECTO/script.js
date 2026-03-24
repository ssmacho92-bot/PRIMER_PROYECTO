function agregarTarea() {
  const input = document.getElementById("inputTarea");
  const texto = input.value;

  if (texto === "") return;

  const li = document.createElement("li");
  li.innerText = texto;

  // Marcar como completada
  li.addEventListener("click", function() {
    li.classList.toggle("completada");
  });

  // Botón eliminar
  const botonEliminar = document.createElement("button");
  botonEliminar.innerText = "❌";

  botonEliminar.addEventListener("click", function() {
    li.remove();
  });

  li.appendChild(botonEliminar);

  document.getElementById("lista").appendChild(li);

  input.value = "";
}