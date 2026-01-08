// --- FUNCIONES PARA SIMULAR CSV CON LOCALSTORAGE ---

// Guardar fila en CSV simulado
function agregarFilaCSV(nombreCSV, fila) {
    let datos = [];
    try {
        datos = JSON.parse(localStorage.getItem(nombreCSV)) || [];
    } catch (e) {
        console.warn("JSON corrupto en localStorage, se reinicia el array");
        datos = [];
    }
    datos.push(fila);
    localStorage.setItem(nombreCSV, JSON.stringify(datos));
}

// Leer filas desde CSV simulado
function leerFilasCSV(nombreCSV) {
    try {
        return JSON.parse(localStorage.getItem(nombreCSV)) || [];
    } catch (e) {
        console.warn("JSON corrupto en localStorage, se reinicia el array");
        localStorage.setItem(nombreCSV, JSON.stringify([]));
        return [];
    }
}

// Cargar tabla de pacientes
function cargarPacientes() {
    const tbody = document.querySelector("#tablaPacientes tbody");
    if (!tbody) return; // Evita errores si la tabla no existe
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


// --- VALIDACIÓN DE CÉDULA ECUATORIANA ---
function validarCedulaEcuador(cedula) {
    if (!/^\d{10}$/.test(cedula)) return false; // Debe tener 10 dígitos

    const digitoVerificador = parseInt(cedula[9]);
    let suma = 0;

    for (let i = 0; i < 9; i++) {
        let num = parseInt(cedula[i]);
        if (i % 2 === 0) {
            num *= 2;
            if (num > 9) num -= 9;
        }
        suma += num;
    }

    const residuo = suma % 10;
    const calculado = residuo === 0 ? 0 : 10 - residuo;

    return digitoVerificador === calculado;
}

// --- EVENTOS DEL FORMULARIO ---
document.addEventListener("DOMContentLoaded", () => {
    cargarPacientes();

    const form = document.getElementById("formPaciente");
    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const cedula = document.getElementById("cedula").value.trim();
        const nombres = document.getElementById("nombres").value.trim();
        const apellidos = document.getElementById("apellidos").value.trim();
        const fechaNacimiento = document.getElementById("fechaNacimiento").value;
        const sexo = document.getElementById("sexo").value;

        // Validar campos vacíos
        if (!cedula || !nombres || !apellidos || !fechaNacimiento || !sexo) {
            alert("Todos los campos son obligatorios");
            return;
        }

        // Validar cédula ecuatoriana
        if (!validarCedulaEcuador(cedula)) {
            alert("Cédula ecuatoriana inválida");
            return;
        }
                // Validar que la fecha de nacimiento no sea futura
        const hoy = new Date();
        const fechaNac = new Date(fechaNacimiento);
        if (fechaNac > hoy) {
            alert("La fecha de nacimiento no puede ser futura");
            return;
        }

        // Guardar paciente
        const fila = `${cedula},${nombres},${apellidos},${fechaNacimiento},${sexo}`;
        agregarFilaCSV("pacientes", fila);

        // Limpiar formulario y recargar tabla
        form.reset();
        cargarPacientes();
    });
});
