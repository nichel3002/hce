// Función para leer CSV simulado desde localStorage
function leerFilasCSV(nombreCSV) {
    try {
        return JSON.parse(localStorage.getItem(nombreCSV)) || [];
    } catch (e) {
        console.warn("JSON corrupto en localStorage, se reinicia el array");
        localStorage.setItem(nombreCSV, JSON.stringify([]));
        return [];
    }
}

// Función para cargar todos los pacientes en la tabla
function cargarPacientes() {
    const tbody = document.querySelector("#tablaConsulta tbody");
    if (!tbody) return;
    tbody.innerHTML = "";

    const filas = leerFilasCSV("pacientes");

    filas.forEach(fila => {
        const tr = document.createElement("tr");
        fila.split(",").forEach(dato => {
            const td = document.createElement("td");
            td.textContent = dato;
            tr.appendChild(td);
        });
        tbody.appendChild(tr);
    });
}

// Función de búsqueda por cédula o apellido
function buscarPaciente() {
    const valorBusqueda = document.getElementById("busqueda").value.trim().toLowerCase();
    const tbody = document.querySelector("#tablaConsulta tbody");
    tbody.innerHTML = "";

    if (!valorBusqueda) {
        alert("Ingrese cédula o apellido para buscar");
        return;
    }

    const filas = leerFilasCSV("pacientes");

    const resultados = filas.filter(fila => {
        const datos = fila.split(",");
        const cedula = datos[0].toLowerCase();
        const apellido = datos[2].toLowerCase();
        return cedula.includes(valorBusqueda) || apellido.includes(valorBusqueda);
    });

    if (resultados.length === 0) {
        tbody.innerHTML = "<tr><td colspan='5'>No se encontraron resultados</td></tr>";
        return;
    }

    resultados.forEach(fila => {
        const tr = document.createElement("tr");
        fila.split(",").forEach(dato => {
            const td = document.createElement("td");
            td.textContent = dato;
            tr.appendChild(td);
        });
        tbody.appendChild(tr);
    });
}

// Evento para el botón de búsqueda
document.getElementById("btnBuscar").addEventListener("click", buscarPaciente);

// Cargar todos los pacientes al abrir la página
document.addEventListener("DOMContentLoaded", cargarPacientes);
