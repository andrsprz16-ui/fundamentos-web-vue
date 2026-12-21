console.log("app.js conectado correctamente");
// 1. Seleccionar elementos del DOM
const formulario = document.querySelector("#form-contacto");
const inputNombre = document.querySelector("#nombre");
const inputCorreo = document.querySelector("#correo");
const inputMensaje = document.querySelector("#mensaje");
const estadoEnvio = document.querySelector("#estado-envio");

// 2. Escuchar el evento submit del formulario
formulario.addEventListener("submit", (event) => {
  // Frenar la recarga automática del navegador
  event.preventDefault();

  // 3. Leer y limpiar los valores
  const nombre = inputNombre.value.trim();
  const correo = inputCorreo.value.trim();
  const mensaje = inputMensaje.value.trim();
  

    //4. Validacion defensiva: evitar campos con solo espacios en blanco
    if  (!nombre || !correo || !mensaje) {
        estadoEnvio.textContent ="Por favor completa todos los campos sin dejar espacios vacíos";
        estadoEnvio.style.color ="#b91c1c"; // rojo de aviso
        return;
}
// 1. Recuperar mensajes previos guardados (o iniciar una lista vacía)
const mensajesGuardados = JSON.parse(localStorage.getItem("mensajesContacto")) || [];

// 2. Dentro de tu evento submit, después del if (!nombre || !correo || !mensaje):
const nuevoMensaje = {
  nombre,
  correo,
  mensaje,
  fecha: new Date().toLocaleString("es-MX")
};

mensajesGuardados.push(nuevoMensaje);
localStorage.setItem("mensajesContacto", JSON.stringify(mensajesGuardados));

// 3. Mostrar confirmación en pantalla (DOM)
estadoEnvio.style.color = "#15803d";
estadoEnvio.textContent = `¡Gracias, ${nombre}! Mensaje guardado (${mensajesGuardados.length} en total).`;

console.log("Mensajes en localStorage:", mensajesGuardados);
formulario.reset();
  // 5. Mostrar confirmación en pantalla (DOM)
  estadoEnvio.textContent = `¡Gracias, ${nombre}! Recibimos tu mensaje (${correo}).`;

  // 6. Ver los datos en consola y limpiar el formulario
  console.log({ nombre, correo, mensaje });
  formulario.reset();
});