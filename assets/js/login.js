document.addEventListener("DOMContentLoaded", () => {
    const formLogin = document.getElementById("formLogin");
    const erroresLogin = document.getElementById("erroresLogin");

    if (formLogin) {
        formLogin.addEventListener("submit", (e) => {
            e.preventDefault();

            const email = document.getElementById("emailLogin").value.trim();
            const pass = document.getElementById("passwordLogin").value.trim();

            erroresLogin.innerHTML = "";

            if (!email || !pass) {
                erroresLogin.innerHTML = "<p style='color:red'>Todos los campos son obligatorios.</p>";
                return;
            }

            let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

            const usuario = usuarios.find(u => u.email === email && u.pass === pass);

            if (!usuario) {
                erroresLogin.innerHTML = "<p style='color:red'>Correo o contraseña incorrectos.</p>";
                return;
            }
            localStorage.setItem("usuarioActivo", JSON.stringify(usuario));

            alert("Bienvenido " + usuario.nombre);
            window.location.href = "../index.html";
        });
    }
});