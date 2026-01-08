const rol = localStorage.getItem("rol");
const usuario = localStorage.getItem("usuario");

const titulo = document.getElementById("tituloPanel");
const menu = document.getElementById("menuOpciones");

if (!rol || !usuario) {
    window.location.href = "../../index.html";
}

if (rol === "medico") {
    titulo.textContent = "Panel del Médico";

    menu.innerHTML = `
        <button onclick="ir('pacientes/registro.html')">Registrar Paciente</button>
        <button onclick="ir('pacientes/consulta.html')">Consulta de Pacientes</button>
        <button onclick="ir('historia_clinica/historia.html')">Historia Clínica</button>
        <button onclick="ir('historia_clinica/orden_medica.html')">Orden Médica</button>
        <button onclick="ir('resultados/resultados.html')">Ver Resultados</button>
    `;
}

if (rol === "laboratorio") {
    titulo.textContent = "Panel del Laboratorista";

    menu.innerHTML = `
        <button onclick="ir('laboratorio/laboratorio.html')">Módulo Laboratorio</button>
        <button onclick="ir('laboratorio/carga_resultados.html')">Cargar Resultados</button>
        <button onclick="ir('resultados/resultados.html')">Resultados</button>
    `;
}

function ir(ruta) {
    window.location.href = "../" + ruta;
}

function logout() {
    localStorage.clear();
    window.location.href = "../../index.html";
}
