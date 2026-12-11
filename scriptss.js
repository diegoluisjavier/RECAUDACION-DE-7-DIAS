function calcular() {

    // Obtener los valores ingresados
    let lunes = Number(document.getElementById("lunes").value);
    let martes = Number(document.getElementById("martes").value);
    let miercoles = Number(document.getElementById("miercoles").value);
    let jueves = Number(document.getElementById("jueves").value);
    let viernes = Number(document.getElementById("viernes").value);
    let sabado = Number(document.getElementById("sabado").value);
    let domingo = Number(document.getElementById("domingo").value);

    // Guardar las recaudaciones
    let recaudaciones = [
        lunes, martes, miercoles, jueves,
        viernes, sabado, domingo
    ];

    // Calcular el total semanal
    let total = 0;

    for (let i = 0; i < 7; i++) {
        total = total + recaudaciones[i];
    }

    // Contar los dias que superaron los 300000
    let cantidadDias = 0;

    for (let i = 0; i < 7; i++) {

        if (recaudaciones[i] > 300000) {
            cantidadDias++;
        }

    }

    // Calcular el promedio
    let promedio = total / 7;

    // Mostrar resultados
    document.getElementById("resultado").innerHTML =
        "Total semanal: $" + total.toLocaleString("es-AR") +
        "<br>Dias que superaron $300.000: " + cantidadDias +
        "<br>Promedio semanal: $" + promedio.toLocaleString("es-AR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

}