// /// Seleccionar el formulario y enviar el evento (refactorizado para evitar la repeticion del evento)
// let formulario = document.querySelector("#formulario");

// // Evnto para el enveio del formulario
// formulario.addEventListener("submit"”, function(event) {
// event.preventDefault(); // Evitar el envio del 

//      // Capturar el valor del input
//      let nombre = document.querySelector("#nombre").value;

//      console.log("Formulario enviado");
//       console.log(nombre); // Mostrar el valor del input
//});

// Seleccionar el formulario
let formulario =
document.querySelector("#formulario");

formulario.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        console.log("formulario enviado");
    }
);

// Capturar el valor del input
let nombre =
document.querySelector("#nombre");

nombre.addEventListener(
    "submit",
    function(event){

        event.preventDefault();

        console.log(nombre.value);
        
    }
);