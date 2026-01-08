document.addEventListener("DOMContentLoaded", cargarResultados);

function cargarResultados() {
    const tbody = document.querySelector("#tablaResultados tbody");
    const resultados = leerFilasCSV("resultados");
    tbody.innerHTML = "";

    if (resultados.length === 0) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");
        td.colSpan = 6;
        td.textContent = "No hay resultados disponibles";
        tr.appendChild(td);
        tbody.appendChild(tr);
        return;
    }

    resultados.forEach(fila => {
        const [idOrden, cedula, paciente, examen, resultado, , fecha] = fila.split(",");

        const tr = document.createElement("tr");
        [idOrden, cedula, paciente, examen, resultado, fecha].forEach(dato => {
            const td = document.createElement("td");
            td.textContent = dato;
            tr.appendChild(td);
        });

        tbody.appendChild(tr);
    });

    mostrarHL7(resultados);
}

function mostrarHL7(resultados) {
    const mensajes = procesarResultadosHL7();
    document.getElementById("hl7").textContent = mensajes.join("\n\n");
}
