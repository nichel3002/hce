function obtenerCSV(nombre) {
    return localStorage.getItem(nombre) || "";
}

function guardarCSV(nombre, contenido) {
    localStorage.setItem(nombre, contenido);
}

function agregarFilaCSV(nombre, fila) {
    let csv = obtenerCSV(nombre);
    csv += fila + "\n";
    guardarCSV(nombre, csv);
}

function leerFilasCSV(nombre) {
    let csv = obtenerCSV(nombre);
    if (csv.trim() === "") return [];
    return csv.trim().split("\n");
}
