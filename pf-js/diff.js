/** Diferencias 
 * hoisting: las funciones declaradas se elevan al inicio del scope, mientras que las funciones expresadas no.
 * 
 * this: las funciones declaradas tienen su propio contexto de this, mientras que las funciones expresadas heredan el contexto de this del scope en el que se encuentran.
 * 
 * arguments: las funciones declaradas tienen acceso al objeto arguments, mientras que las funciones expresadas no.
 * 
 * return: las funciones declaradas pueden tener un valor de retorno, mientras que las funciones expresadas no.
 * 
 * nombre: las funciones declaradas tienen un nombre, mientras que las funciones expresadas no.
 * 
 * invocación: las funciones declaradas se pueden invocar antes de ser definidas, mientras que las funciones expresadas no.
 *  
 */


console.log("Ejemplo de función declarada " + multiplyNumbers(2, 3));
function multiplyNumbers(a, b) {
    return a * b;
}

const divideNumbers = (a, b) => a / b;

const addNumbers = (a, b) => a + b;

console.log("Ejemplo de función expresada " + addNumbers(2, 3));
console.log("Ejemplo de función expresada " + divideNumbers(6, 2));
