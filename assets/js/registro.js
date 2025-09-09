document.addEventListener("DOMContentLoaded", () => {
    const formRegistro = document.getElementById("formRegistro");
    const errores = document.getElementById("erroresRegistro");
    const dominiosPermitidos = ["@duoc.cl", "@profesor.duoc.cl", "@gmail.com"];

    formRegistro.addEventListener("submit", (e) => {
        e.preventDefault();

        const nombre = document.getElementById("nombreRegistro").value.trim();
        const email = document.getElementById("emailRegistro").value.trim();
        const pass = document.getElementById("idPass").value.trim();
        const pass2 = document.getElementById("idPass2").value.trim();
        const terminos = document.getElementById("regTerminos").checked;

        errores.innerHTML = "";

        if (!nombre || !email || !pass || !pass2) {
            errores.innerHTML = "<p style='color:red'>Todos los campos son obligatorios.</p>";
            return;
        }
        if (pass !== pass2) {
            errores.innerHTML = "<p style='color:red'>Las contraseñas no coinciden.</p>";
            return;
        }
        if (!terminos) {
            errores.innerHTML = "<p style='color:red'>Debes aceptar los términos.</p>";
            return;
        }
        if (pass.length < 4 || pass.length > 10) {
            errores.innerHTML = "<p style='color:red'>La contraseña debe tener mínimo 4 y máximo 10 caracteres.</p>";
            return;
        }
        const dominioValido = dominiosPermitidos.some(dominio => email.endsWith(dominio));
        if (!dominioValido) {
            errores.innerHTML = "<p style='color:red'>Solo se aceptan correos @duoc.cl, @profesor.duoc.cl<br> o @gmail.com</br></p>";
            return;
        }

        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        const existe = usuarios.some(u => u.email === email);
        if (existe) {
            errores.innerHTML = "<p style='color:red'>Este correo ya está registrado</p>";
            return;
        }

        const usuario = { nombre, email, pass };
        usuarios.push(usuario);
        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        alert("Registro exitoso");
        window.location.href = "login.html";
    });
});