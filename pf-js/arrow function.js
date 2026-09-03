/** 
 * Funciones flecha (arrow functions) en JavaScript son una forma concisa de escribir funciones. Se introdujeron en ECMAScript 6 (ES6) y tienen una sintaxis más corta que las funciones tradicionales. Además, las funciones flecha no tienen su propio contexto de `this`, lo que significa que heredan el valor de `this` del contexto en el que fueron definidas.
 * !Importante
 * Return implicito: Si la función flecha tiene una sola expresión, puedes omitir las llaves `{}` y el `return`. El valor de esa expresión se devolverá automáticamente.
 * 
 * Expresiones lambda: Las funciones flecha son especialmente útiles para funciones de una sola línea, como las que se pasan como callbacks a métodos de arrays (por ejemplo, `map`, `filter`, `reduce`).
 */
const addTwoNumbers = (a, b) => a + b;
let result = addTwoNumbers(5, 10);
console.log(`El resultado de sumar 5 y 10 es: ${result}`);

// Ejemplo de función flecha con una sola expresión
const square = x => x * x;
console.log(`El cuadrado de 4 es: ${square(4)}`);

// Ejemplo de función flecha con múltiples parámetros y cuerpo de función
const multiply = (a, b) => {
    const product = a * b;
    return product;
};
console.log(`El producto de 6 y 7 es: ${multiply(6, 7)}`);

// Ejemplo de función flecha como callback
const numbers = [1, 2, 3, 4, 5];
const squaredNumbers = numbers.map(num => num * num);
console.log(`Los números al cuadrado son: ${squaredNumbers}`);

const addTwoNumber = (a, b) => a + b;
console.log(`El resultado de sumar 5 y 10 es: ${addTwoNumber(5, 10)}`);