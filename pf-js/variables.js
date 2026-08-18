/**
 * En Java script hay 3 formas de declarar variables
 * una forma ya no es recomendable, es la forma de declarar variables con var, ya que esta forma tiene un alcance global y puede ser modificada en cualquier parte del código.
 * Al proceso de crear una variable se le llama declaración, y al asignarle un valor a esa variable se le llama inicialización.
 * a las variables que pueden ser reasignadas se declaran con la palabra reservada let, y a las variables que no pueden ser reasignadas se declaran con la palabra reservada const.
 * El operador = se conoce como operador de asignación, y se utiliza para asignar un valor a una variable.
 * una vez creada una variable, se puede acceder a su valor utilizando el nombre de la variable.
 * Las palabras reservadas para el lenguaje de programación JavaScript son palabras que tienen un significado especial y no se pueden utilizar como nombres de variables, funciones o identificadores. Algunas de las palabras reservadas en JavaScript son: break, case, catch, class, const, continue, debugger, default, delete, do, else, export, extends, finally, for, function, if, import, in, instanceof, let, new, return, super, switch, this, throw, try, typeof, var, void, while y with.
Para mover lineas podemos utilizar la combinación de teclas Alt + Shift + flecha arriba o flecha abajo, para mover la línea de código hacia arriba o hacia abajo respectivamente.

birthYear = 2000; // error, ya que birthYear es una constante y no puede ser reasignada
 */
let nombre = "Alen"; // declaración e inicialización de la variable nombre, tipo de dato string
const birthYear = 1998; // declaración e inicialización de la variable birthYear tipo de dato number
console.log(nombre);
console.log (birthYear);

// Reasignación de variables
nombre = "Alen13"; // reasignación de la variable nombre
console.log(nombre);

// Declaración de variables sin inicialización
let edad; // declaración de la variable edad sin inicialización
console.log(edad); // undefined, ya que no se le ha asignado un valor a la variable edad

// Inicialización de variables
edad = 25; // inicialización de la variable edad
console.log(edad); // 25, ya que se le ha asignado un valor a la variable edad

edad= 28; // reasignación de la variable edad
console.log(edad); // 28, ya que se le ha asignado un nuevo valor a la variable edad

/**
 * Concatenar variables
 * La concatenación de variables es el proceso de unir dos o más variables en una sola cadena de texto. En JavaScript, se puede concatenar variables utilizando el operador +.
 * Por ejemplo, si tenemos dos variables nombre y apellido, podemos concatenarlas de la siguiente manera:
 * let nombre = "Alen";
 * let apellido = "Gonzalez";
 * let nombreCompleto = nombre + " " + apellido;
 * console.log(nombreCompleto); // Alen Gonzalez
 */
let apellido = "Sanchez"; // declaración e inicialización de la variable apellido tipo de dato string
let nombreCompleto = nombre + " " + apellido; // concatenación de las variables nombre y apellido
console.log(nombreCompleto); // Alen Sanchez

console.log("Mi nombre es " + nombre + " y mi apellido es " + apellido); // Mi nombre es Alen y mi apellido es Sanchez
