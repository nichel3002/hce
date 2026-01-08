document.addEventListener("DOMContentLoaded", () => {
    cargarPacientes();
    cargarOrdenes();

    const form = document.getElementById("formOrden");
    if (form) {
        form.addEventListener("submit", generarOrden);
    }
});

// Función para leer CSV simulado
function leerFilasCSV(nombreCSV) {
    try {
        return JSON.parse(localStorage.getItem(nombreCSV)) || [];
    } catch (e) {
        console.warn("JSON corrupto en localStorage, se reinicia el array");
        localStorage.setItem(nombreCSV, JSON.stringify([]));
        return [];
    }
}

// Función para agregar fila a CSV simulado
function agregarFilaCSV(nombreCSV, fila) {
    let datos = [];
    try {
        datos = JSON.parse(localStorage.getItem(nombreCSV)) || [];
    } catch (e) {
        datos = [];
    }
    datos.push(fila);
    localStorage.setItem(nombreCSV, JSON.stringify(datos));
}

// Cargar pacientes en el select
function cargarPacientes() {
    const select = document.getElementById("paciente");
    if (!select) return;

    // Limpiar opciones excepto la primera
    select.innerHTML = `<option value="">Seleccione paciente</option>`;

    const pacientes = leerFilasCSV("pacientes");

    pacientes.forEach(fila => {
        const [cedula, nombres, apellidos] = fila.split(",");
        const option = document.createElement("option");
        option.value = `${cedula}|${nombres}|${apellidos}`;
        option.textContent = `${cedula} - ${nombres} ${apellidos}`;
        select.appendChild(option);
    });
}

// Generar orden médica
function generarOrden(e) {
    e.preventDefault();

    const pacienteData = document.getElementById("paciente").value;
    const examen = document.getElementById("examen").value.trim();
    const prioridad = document.getElementById("prioridad").value;

    if (!pacienteData || !examen || !prioridad) {
        alert("Todos los campos son obligatorios");
        return;
    }

    const [cedula, nombres, apellidos] = pacienteData.split("|");
    const idOrden = "ORD-" + Date.now();

    const fila = `${idOrden},${cedula},${nombres} ${apellidos},${examen},${prioridad}`;
    agregarFilaCSV("ordenes", fila);

    document.getElementById("formOrden").reset();
    cargarOrdenes();
}

// Cargar órdenes en la tabla
function cargarOrdenes() {
    const tbody = document.querySelector("#tablaOrdenes tbody");
    if (!tbody) return;

    tbody.innerHTML = "";
    const ordenes = leerFilasCSV("ordenes");

    ordenes.forEach(fila => {
        const tr = document.createElement("tr");
        fila.split(",").forEach(dato => {
            const td = document.createElement("td");
            td.textContent = dato;
            tr.appendChild(td);
        });
        tbody.appendChild(tr);
    });
}
