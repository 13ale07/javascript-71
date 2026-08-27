/**
 * For loop 
 * Estructura de datos array
 * Qué son y por qué son importantes?
 * son estructuras que nos ayudan a agrupar y/o ordenar datos 
 * un ato no representa nada por si solo
 * Datos juntos y dandoles contexto se vuelven información
 * Array es una estructura de datos ordenada 
 * !importante 
 * los datos se identifican por un indice, empieza a contar desde 0 
 * el tamaño real se cuenta desde 1 
 * !importante pero particular de JS
 * podemos guardar cualquier tipo de dato dentro del array, inclyuso combinaciones 
 * Tienen tamaño dinámico
 * 
 */
//definición de un array 
const arrayVacio = [];
const arrayContenido = ["Alberto", 20, true];
const months = ["Jan", "March", "April", "June"];

//obtención de un elemento guardado en un array 
// Notación corchete
console.log(arrayContenido[1]); // 20
console.log(arrayContenido[0]); //Alberto
console.log(arrayContenido[2]); // true

// Ingresar datos al array
//Métodos:
console.log("Array antes");
console.log(arrayContenido);
arrayContenido.unshift("Javier");
console.log("Array después");
console.log(arrayContenido);

console.log("Array antes");
console.log(arrayContenido);
arrayContenido.unshift("Daniel", false);
console.log("Array después");
console.log(arrayContenido);

/**
 * Eliminar datos 
 * 1. shift elimina y devuelve el elemento en la posición 0 
 * 2.  pop elimina y devuelve el ultimo elemento del array
 * 
 * nota: 
 * lo que va dentro de los parentesis de un método o función se conoce como argumento
 */
console.log("Array antes");
console.log(arrayContenido);
//arrayContenido.shift();
console.log(`Elemento eliminado ${arrayContenido.shift()}`);
console.log("Array después");
console.log(arrayContenido);

console.log("Array antes");
console.log(arrayContenido);
//arrayContenido.pop();
console.log(`Elemento eliminado ${arrayContenido.pop()}`);
console.log("Array después");
console.log(arrayContenido);

/**
 * Reasignar el valor de un indice
 */

arrayContenido[0]= "Liz";
arrayContenido[2]= "Josue";

console.log(`Resultado de la reasignación de un elemento ${arrayContenido}`);
console.log(arrayContenido);

/**
 * Splice
 * Elimina elementos 
 */

arrayContenido.splice(1,2); 
console.log(arrayContenido);

/**
 * Agregar elementos 
 */

console.log(months);
months.splice(2,0, "Mar");
console.log(months);
