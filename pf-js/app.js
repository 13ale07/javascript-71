/**
 * Objetos en JS (json)
 * Son una estructura de datos similar a un diccionario en otros lenguajes de programación. Los objetos en JavaScript se utilizan para almacenar colecciones de datos y entidades más complejas. Un objeto es una colección de propiedades, y una propiedad es una asociación entre un nombre (o clave) y un valor.
 * 
 * ? Se organiza en pares 
 * ?llave: valor asociado 
 * ?Es una estructura de datos desordenada
 * ?aqui los datos se obtienen mediante la llave 
 * !no son los mismos objetos que los de programación orientada a objetos (OOP), aunque comparten algunas similitudes.
 * !Las llaves no se pueden repetir, y cada llave debe ser única dentro de un objeto.
 * ?Sintaxis de un objeto: Los objetos se definen utilizando llaves {}. Cada propiedad del objeto se define como un par clave-valor, donde la clave es una cadena (string) y el valor puede ser cualquier tipo de dato, incluyendo otros objetos o funciones.
 * */
const participante = {
    nombre: "Juan Pérez",
    edad: 30,
    profesion: "Desarrollador",
    habilidades: ["JavaScript", "React", "Node.js"],
    direccion: {
        calle: "Calle Falsa 123",
        ciudad: "Ciudad de México",
        pais: "México"
    },
    saludar: function() {
        console.log(`Hola, mi nombre es ${this.nombre} y soy ${this.profesion}. Se ocupar de mis habilidades en ${this.habilidades.join(", ")}.`);
    }
};

//  ${this.habilidades.join(", ")}.`); esta línea dentro del método `saludar` utiliza la función `join` para convertir el array de habilidades en una cadena de texto, separando cada habilidad con una coma y un espacio. Esto permite que el mensaje de saludo incluya todas las habilidades del participante de manera legible.
// La función `join` es un método de los arrays en JavaScript que une todos los elementos de un array en una sola cadena, utilizando un separador especificado. En este caso, el separador es una coma seguida de un espacio (", "), lo que hace que las habilidades se presenten de manera clara y organizada en el mensaje de saludo.

// Accediendo a propiedades del objeto
console.log(participante.nombre); // Juan Pérez
console.log(participante.habilidades[1]); // React
console.log(participante.direccion.ciudad); // Ciudad de México
console.log(participante.nacionalidad); // Mexicano

// Llamando al método del objeto
participante.saludar(); // Hola, mi nombre es Juan Pérez y soy Desarrollador.

/**
 * El método `saludar` es una función definida dentro del objeto `participante`. Cuando se llama a este método, utiliza la palabra clave `this` para referirse al objeto actual y acceder a sus propiedades.
 * 
 * para agregar una nueva propiedad a un objeto, se puede hacer de la siguiente manera:
 * participante.nacionalidad = "Mexicano";
 * 
 * para eliminar una propiedad de un objeto, se puede hacer de la siguiente manera:
 * delete participante.edad;
 * 
 * para verificar si una propiedad existe en un objeto, se puede hacer de la siguiente manera:
 * console.log("profesion" in participante); // true
 * 
 * para obtener todas las llaves de un objeto, se puede hacer de la siguiente manera:
 * console.log(Object.keys(participante)); // ["nombre", "edad", "profesion", "habilidades", "direccion", "saludar"]
 * 
 * para obtener todos los valores de un objeto, se puede hacer de la siguiente manera:
 * console.log(Object.values(participante)); // ["Juan Pérez", 30, "Desarrollador", ["JavaScript", "React", "Node.js"], {calle: "Calle Falsa 123", ciudad: "Ciudad de México", pais: "México"}, function() { ... }]
 * 
 * para obtener todas las entradas (pares clave-valor) de un objeto, se puede hacer de la siguiente manera:
 * console.log(Object.entries(participante)); // [["nombre", "Juan Pérez"], ["edad", 30], ["profesion", "Desarrollador"], ["habilidades", ["JavaScript", "React", "Node.js"]], ["direccion", {calle: "Calle Falsa 123", ciudad: "Ciudad de México", pais: "México"}], ["saludar", function() { ... }]]  
 */

participante.nacionalidad = "Mexicano"; // Agregando una nueva propiedad

delete participante.edad;

console.log(participante);

/**
 * Los puntos más mas importantes sobre los objetos en JavaScript son:
 * 1. Los objetos son colecciones de propiedades, donde cada propiedad es un par clave-valor.
 * 2. Las llaves (claves) deben ser únicas dentro de un objeto.
 * 3. Los valores pueden ser de cualquier tipo de dato, incluyendo otros objetos y funciones.
 * 4. Se accede a las propiedades mediante la notación de punto o la notación de corchetes.
 * 5. Los objetos son estructuras de datos desordenadas, lo que significa que no garantizan un orden específico para sus propiedades.
 * 6. Se pueden agregar, eliminar y verificar propiedades dinámicamente.
 * 7. Los métodos son funciones definidas dentro de un objeto que pueden acceder a sus propiedades utilizando `this`.
 */

// Obteniendo todas las llaves del objeto
console.log(Object.keys(participante));

// Obteniendo todos los valores del objeto
console.log(Object.values(participante));