
let a, b;

let  suma, resta, mult, div, residuo, potencia;

a = parseFloat(prompt("Ingrese el primer número: "));
b = parseFloat(prompt("Ingrese el segundo número: "));

// Resultados de operaciones
suma = a + b;
resta = a - b;
mult = a * b;
div = a / b;
residuo = a % b;
potencia = a ** b;

// Mostrar resultados
document.write("La suma es: ", suma, "<br>");
document.write("La resta es: ", resta, "<br>");
document.write("La multiplicación es: ", mult, "<br>");
document.write("La división es: ", div, "<br>");
document.write("El residuo es: ", residuo, "<br>");
document.write("La potencia es: ", potencia, "<br>");
