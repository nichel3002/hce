function generarMensajeHL7(filaResultado) {
    const [
        idOrden,
        cedula,
        paciente,
        examen,
        resultado,
        observaciones,
        fecha
    ] = filaResultado.split(",");

    const msh = [
        "MSH",
        "^~\\&",
        "LAB",
        "HCE",
        "CLINICA",
        "HCE",
        fecha.replace(/-/g, ""),
        "",
        "ORU^R01",
        idOrden,
        "P",
        "2.5"
    ].join("|");

    const pid = [
        "PID",
        "1",
        "",
        cedula,
        "",
        paciente.replace(" ", "^"),
        "",
        "",
        ""
    ].join("|");

    const obr = [
        "OBR",
        "1",
        idOrden,
        "",
        examen,
        "",
        fecha
    ].join("|");

    const obx = [
        "OBX",
        "1",
        "ST",
        examen,
        "",
        resultado,
        "",
        "",
        "",
        "F"
    ].join("|");

    return [msh, pid, obr, obx].join("\n");
}
function procesarResultadosHL7() {
    const resultados = leerFilasCSV("resultados");
    let mensajesHL7 = [];

    resultados.forEach(fila => {
        const mensaje = generarMensajeHL7(fila);
        mensajesHL7.push(mensaje);
    });

    return mensajesHL7;
}
