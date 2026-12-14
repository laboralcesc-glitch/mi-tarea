
$(document).ready(function() {

    $("#boton").click(function() {
        $("#empleados").slideToggle();
    });

    $("#contenido").hover(
        function() {
            $(this).css("background-color", "#dce6f1");
        },
        function() {
            $(this).css("background-color", "white");
        }
    );

    $("#boton").on("keydown", function() {
        $(this).css("background-color", "#4a8c5c");
    });

    $("#boton").on("keyup", function() {
        $(this).css("background-color", "#263b59");
    });

    $("#contenido").hide().fadeIn(1000);

    new Chart(document.getElementById("grafica"), {
        type: "bar",
        data: {
            labels: ["Enero", "Febrero", "Marzo"],
            datasets: [{
                label: "Ventas en pesos",
                data: [12000, 18000, 15000]
            }]
        }
    });

});
