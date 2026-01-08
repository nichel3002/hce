function descargarCSV(nombreArchivo, contenido) {
    const blob = new Blob([contenido], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const enlace = document.createElement("a");
    enlace.setAttribute("href", url);
    enlace.setAttribute("download", nombreArchivo);
    enlace.click();
}
function volverAlMenu() {
    const rol = localStorage.getItem("rol");

    if (!rol) {
        // Si no hay sesión, vuelve al login
        window.location.href = "../../index.html";
        return;
    }

    const rutaBase = window.location.pathname.split("/pages")[0];
    window.location.href = rutaBase + "/pages/menu/menu.html";
}

function cerrarSesion() {
     // Elimina solo los datos de usuario logueado
    localStorage.removeItem("usuario");
    localStorage.removeItem("rol");
    window.location.href = "../../index.html";
}

