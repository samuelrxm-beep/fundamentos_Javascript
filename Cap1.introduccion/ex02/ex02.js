var nombre; //declaracion de variable "nombre"
nombre = "Juan"; //asignacion de valor a la variable "nombre"
console.log(nombre); //imprime el valor de la variable "nombre" en la consola

var nombre="Maria"; //re-asignacion de valor a la variable "nombre"
console.log(nombre); //imprime el nuevo valor de la variable "nombre" en la consola

var nombre="Carlos"; //re-asignacion de valor a la variable "nombre"
console.log(nombre); //imprime el nuevo valor de la variable "nombre" en la consola

var nombre="Ana"; //re-asignacion de valor a la variable "nombre"
console.log(nombre); //imprime el nuevo valor de la variable "nombre" en la consola

/* Uso del la palabra reservada 'let' para declarar una variable llamada 'bebida' y asignarle diferentes valores a lo largo del código. Cada vez que se asigna un nuevo valor a la variable 'bebida', se muestra su contenido en la consola.

Diferencia entre var y let: La palabra reservada 'var' tiene un alcance de función, lo que significa que la variable declarada con 'var' es accesible dentro de la función en la que se declara. Por otro lado, 'let' tiene un alcance de bloque, lo que significa que la variable declarada con 'let' solo es accesible dentro del bloque en el que se declara (por ejemplo, dentro de un bucle o una estructura condicional). Además, 'let' no permite redeclarar la misma variable dentro del mismo bloque, mientras que 'var' sí lo permite. */

let bebida; //declaracion de variable "bebida"
bebida = "Coca-Cola"; //asignacion de valor a la variable "bebida"
console.log(bebida); //imprime el valor de la variable "bebida" en la consola   

bebida = "Pepsi"; //re-asignacion de valor a la variable "bebida"
console.log(bebida); //imprime el nuevo valor de la variable "bebida" en la consola

bebida = "Fanta"; //re-asignacion de valor a la variable "bebida"
console.log(bebida); //imprime el nuevo valor de la variable "bebida" en la consola 


// Uso de const para declarar una variable constante llamada 'PI' y asignarle el valor de 3.14159. Luego, se muestra el valor de 'PI' en la consola. Intentar reasignar un nuevo valor a 'PI' resultará en un error, ya que las variables declaradas con 'const' no pueden ser reasignadas.

const PI = 3.14159; //declaracion de variable constante "PI" y asignacion de valor
console.log(PI); //imprime el valor de la variable constante "PI" en la consola
// PI = 3.14; //esto generará un error porque no se puede reasignar un valor a una variable constante

