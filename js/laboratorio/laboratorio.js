document.addEventListener("DOMContentLoaded", cargarOrdenesLaboratorio);

function cargarOrdenesLaboratorio() {
    const tbody = document.querySelector("#tablaLab tbody");
    tbody.innerHTML = "";

    const ordenes = leerFilasCSV("ordenes");

    if (ordenes.length === 0) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");
        td.colSpan = 6;
        td.textContent = "No hay órdenes disponibles";
        tr.appendChild(td);
        tbody.appendChild(tr);
        return;
    }

    ordenes.forEach(fila => {
        const datos = fila.split(",");
        const tr = document.createElement("tr");

        datos.forEach(dato => {
            const td = document.createElement("td");
            td.textContent = dato;
            tr.appendChild(td);
        });

        const tdAccion = document.createElement("td");
        const btn = document.createElement("button");
        btn.textContent = "Procesar";
        btn.onclick = () => {
            localStorage.setItem("ordenSeleccionada", fila);
            window.location.href = "carga_resultados.html";
        };
        tdAccion.appendChild(btn);
        tr.appendChild(tdAccion);

        tbody.appendChild(tr);
    });
}
document.addEventListener("DOMContentLoaded", cargarOrdenSeleccionada);

function cargarOrdenSeleccionada() {
    const data = localStorage.getItem("ordenSeleccionada");
    if (!data) {
        alert("No hay orden seleccionada");
        return;
    }

    const [idOrden, cedula, paciente, examen, prioridad] = data.split(",");

    document.getElementById("infoOrden").innerHTML = `
        <p><strong>ID Orden:</strong> ${idOrden}</p>
        <p><strong>Paciente:</strong> ${paciente}</p>
        <p><strong>Examen:</strong> ${examen}</p>
        <p><strong>Prioridad:</strong> ${prioridad}</p>
    `;
}

document.getElementById("formResultado").addEventListener("submit", function (e) {
    e.preventDefault();

    const resultado = document.getElementById("resultado").value.trim();
    const observaciones = document.getElementById("observaciones").value.trim();
    const orden = localStorage.getItem("ordenSeleccionada");

    if (!resultado || !orden) {
        alert("Resultado obligatorio");
        return;
    }

    const [idOrden, cedula, paciente, examen, prioridad] = orden.split(",");
    const fecha = new Date().toISOString().split("T")[0];

    const fila = `${idOrden},${cedula},${paciente},${examen},${resultado},${observaciones},${fecha}`;
    agregarFilaCSV("resultados", fila);

    localStorage.removeItem("ordenSeleccionada");
    alert("Resultado guardado correctamente");

    window.location.href = "laboratorio.html";
});
