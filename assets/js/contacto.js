document.addEventListener("DOMContentLoaded", () => {
    const formContacto = document.getElementById("formContacto");
    const erroresContacto = document.getElementById("erroresContacto");
    const dominiosPermitidos = ["@duoc.cl", "@profesor.duoc.cl", "@gmail.com"];

    if (formContacto) {
        formContacto.addEventListener("submit", (e) => {
            e.preventDefault();

            const nombre = document.getElementById("nombreContacto").value.trim();
            const email = document.getElementById("emailContacto").value.trim();
            const telefono = document.getElementById("telefonoContacto").value.trim();
            const asunto = document.getElementById("asuntoContacto").value.trim();
            const mensaje = document.getElementById("mensajeContacto").value.trim();

            erroresContacto.innerHTML = "";

            if (!nombre || nombre.length > 100) {
                erroresContacto.innerHTML = "<p style='color:red'>El nombre es obligatorio y debe tener maximo 100 caracteres.</p>";
                return;
            }
            if (!email || email.length > 100) {
                erroresContacto.innerHTML = "<p style='color:red'>El correo es obligatorio y debe tener maximo 100 caracteres.</p>";
                return;
            }
            const dominioValido = dominiosPermitidos.some(dominio => email.endsWith(dominio));
            if (!dominioValido) {
                erroresContacto.innerHTML = "<p style='color:red'>Solo se aceptan correos @duoc.cl, @profesor.duoc.cl o @gmail.com.</p>";
                return;
            }
            if (!/^[0-9]+$/.test(telefono)) {
                erroresContacto.innerHTML = "<p style='color:red'>El telefono solo debe contener números.</p>";
                return;
            }
            if (asunto.length < 5 || asunto.length > 60) {
                erroresContacto.innerHTML = "<p style='color:red'>El asunto debe tener entre 5 y 60 caracteres.</p>";
                return;
            }
            if (mensaje.length > 500) {
                erroresContacto.innerHTML = "<p style='color:red'>El mensaje no puede superar los 500 caracteres.</p>";
                return;
            }
            alert("Mensaje enviado correctamente.");
            formContacto.reset();
        });
    }
});
