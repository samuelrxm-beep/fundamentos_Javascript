
// crear variables para almacenar la información personal del usuario
let nombre, edad, direccion, telefono, correo;

// prompt para solicitar al usuario que ingrese su información personal
// promt es como el input de python, pero en JavaScript se utiliza para mostrar un cuadro de diálogo que solicita al usuario que ingrese información. El valor ingresado por el usuario se almacena en la variable correspondiente.

nombre = prompt("Ingrese su nombre: "); // se pide el nombre del usuario
edad = prompt("Ingrese su edad: "); // se pide el edad del usuario
direccion = prompt("Ingrese su dirección: "); // se pide la dirección del usuario
telefono = prompt("Ingrese su número de teléfono: "); // se pide el número de teléfono del usuario
correo = prompt("Ingrese su correo electrónico: "); // se pide el correo electrónico del usuario


// se muestra la información personal del usuario en la consola 

console.log("Tu información personal es: "); 
console.log("Nombre: " + nombre); 
console.log("Edad: " + edad); 
console.log("Dirección: " + direccion); 
console.log("Teléfono: " + telefono); 
console.log("Correo electrónico: " + correo); 

// se muestra la información personal del usuario en la página web utilizando document.write
document.write("Tu información personal es: <br>");
document.write("Nombre: ", nombre, "<br>"); 
document.write("Edad: ", edad, "<br>"); 
document.write("Dirección: ", direccion, "<br>");
document.write("Teléfono: ", telefono, "<br>");
document.write("Correo electrónico: ", correo, "<br>");