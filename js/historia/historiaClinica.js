document.addEventListener("DOMContentLoaded", () => {
    cargarTablaPacientes();
});

// Leer CSV simulado
function leerFilasCSV(nombreCSV) {
    try {
        return JSON.parse(localStorage.getItem(nombreCSV)) || [];
    } catch (e) {
        localStorage.setItem(nombreCSV, JSON.stringify([]));
        return [];
    }
}

function agregarFilaCSV(nombreCSV, fila, clave = null) {
    let datos = leerFilasCSV(nombreCSV);

    if (clave) {
        const index = datos.findIndex(f => f.split(",")[0] === clave);
        if (index !== -1) {
            datos[index] = fila;
        } else {
            datos.push(fila);
        }
    } else {
        datos.push(fila);
    }

    localStorage.setItem(nombreCSV, JSON.stringify(datos));
}

// Cargar tabla de pacientes
function cargarTablaPacientes() {
    const tbody = document.querySelector("#tablaPacientes tbody");
    tbody.innerHTML = "";

    const pacientes = leerFilasCSV("pacientes");

    pacientes.forEach(fila => {
        const [cedula, nombres, apellidos] = fila.split(",");
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${cedula}</td>
            <td>${nombres}</td>
            <td>${apellidos}</td>
            <td><button class="btn-secondary">Seleccionar</button></td>
        `;

        tr.querySelector("button").addEventListener("click", () => {
            mostrarHistoria(cedula, nombres, apellidos);
        });

        tbody.appendChild(tr);
    });
}

// Mostrar historia clínica
function mostrarHistoria(cedula, nombres, apellidos) {
    document.getElementById("tablaPacientes").style.display = "none";

    const doc = document.getElementById("historiaDocumento");
    doc.style.display = "block";
    document.getElementById("nombrePaciente").textContent = `${nombres} ${apellidos}`;

    const historias = leerFilasCSV("historias");
    const historia = historias.find(f => f.split(",")[0] === cedula);

    if (historia) {
        const datos = historia.split(",");
        document.getElementById("motivo").textContent = datos[2];
        document.getElementById("antecedentes").textContent = datos[3];
        document.getElementById("antecedentesFamiliares").textContent = datos[4];
        document.getElementById("alergias").textContent = datos[5];
        document.getElementById("medicacion").textContent = datos[6];
        document.getElementById("ta").textContent = datos[7];
        document.getElementById("fc").textContent = datos[8];
        document.getElementById("temp").textContent = datos[9];
        document.getElementById("fr").textContent = datos[10];
        document.getElementById("spo2").textContent = datos[11];
        document.getElementById("examenFisico").textContent = datos[12];
        document.getElementById("diagnostico").textContent = datos[13];
        document.getElementById("planTratamiento").textContent = datos[14];
    } else {
        ["motivo","antecedentes","antecedentesFamiliares","alergias","medicacion","ta","fc","temp","fr","spo2","examenFisico","diagnostico","planTratamiento"]
        .forEach(id => document.getElementById(id).textContent = "");
    }

    document.getElementById("editarHistoria").onclick = () => {
        editarHistoria(cedula, nombres, apellidos, historia);
    };
}

// Abrir formulario de edición
function editarHistoria(cedula, nombres, apellidos, historia) {
    document.getElementById("historiaDocumento").style.display = "none";
    const formContainer = document.getElementById("formHistoriaContainer");
    formContainer.style.display = "block";
    document.getElementById("nombrePacienteForm").textContent = `${nombres} ${apellidos}`;
    formContainer.dataset.cedula = cedula;

    if (historia) {
        const datos = historia.split(",");
        document.getElementById("inputMotivo").value = datos[2];
        document.getElementById("inputAntecedentes").value = datos[3];
        document.getElementById("inputAntecedentesFamiliares").value = datos[4];
        document.getElementById("inputAlergias").value = datos[5];
        document.getElementById("inputMedicacion").value = datos[6];
        document.getElementById("inputTA").value = datos[7];
        document.getElementById("inputFC").value = datos[8];
        document.getElementById("inputTemp").value = datos[9];
        document.getElementById("inputFR").value = datos[10];
        document.getElementById("inputSpO2").value = datos[11];
        document.getElementById("inputExamenFisico").value = datos[12];
        document.getElementById("inputDiagnostico").value = datos[13];
        document.getElementById("inputPlanTratamiento").value = datos[14];
    } else {
        document.getElementById("formHistoria").reset();
    }

    document.getElementById("formHistoria").onsubmit = (e) => {
        e.preventDefault();

        const motivo = document.getElementById("inputMotivo").value.trim();
        const antecedentes = document.getElementById("inputAntecedentes").value.trim();
        const antecedentesFamiliares = document.getElementById("inputAntecedentesFamiliares").value.trim();
        const alergias = document.getElementById("inputAlergias").value.trim();
        const medicacion = document.getElementById("inputMedicacion").value.trim();
        const ta = document.getElementById("inputTA").value.trim();
        const fc = document.getElementById("inputFC").value.trim();
        const temp = document.getElementById("inputTemp").value.trim();
        const fr = document.getElementById("inputFR").value.trim();
        const spo2 = document.getElementById("inputSpO2").value.trim();
        const examen = document.getElementById("inputExamenFisico").value.trim();
        const diagnostico = document.getElementById("inputDiagnostico").value.trim();
        const plan = document.getElementById("inputPlanTratamiento").value.trim();

        if (!motivo || !diagnostico) return alert("Los campos con * son obligatorios");

        const fila = `${cedula},${nombres} ${apellidos},${motivo},${antecedentes},${antecedentesFamiliares},${alergias},${medicacion},${ta},${fc},${temp},${fr},${spo2},${examen},${diagnostico},${plan}`;
        agregarFilaCSV("historias", fila, cedula);

        alert("Historia clínica guardada correctamente");
        formContainer.style.display = "none";
        mostrarHistoria(cedula, nombres, apellidos);
    };
}
