// Usuarios simulados del sistema
const usuarios = [
    {
        usuario: "medico1",
        password: "1234",
        rol: "medico"
    },
    {
        usuario: "lab1",
        password: "1234",
        rol: "laboratorio"
    }
];

function login() {
    const user = document.getElementById("usuario").value;
    const pass = document.getElementById("password").value;
    const error = document.getElementById("error");

    if (user === "" || pass === "") {
        error.textContent = "Usuario y contraseña son obligatorios";
        return;
    }

    const encontrado = usuarios.find(
        u => u.usuario === user && u.password === pass
    );

    if (!encontrado) {
        error.textContent = "Credenciales incorrectas";
        return;
    }

    // Guardar sesión
    localStorage.setItem("usuario", encontrado.usuario);
    localStorage.setItem("rol", encontrado.rol);

    // Redirigir según rol
    if (encontrado.rol === "medico") {
        window.location.href = "pages/menu/menu.html";
    }

    if (encontrado.rol === "laboratorio") {
        window.location.href = "pages/menu/menu.html";
    }
}
