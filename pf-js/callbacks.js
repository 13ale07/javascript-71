/**
 * Callbacks
 * Es una funcion que se pasa a otra funcion como argumento, que luego se invoca dentro de la funcion externa para completar algun tipo de rutina o accion.
 * 
 * ?Funciones ciudadanos de primera clase: en JavaScript, las funciones son ciudadanos de primera clase, lo que significa que pueden ser tratadas como cualquier otro valor. Pueden ser asignadas a variables, pasadas como argumentos a otras funciones y retornadas desde otras funciones. Esto permite un estilo de programación más flexible y funcional.
 */
function procesarPago(nombreCliente, callback, cuenta){
    const saldoAPagar = callback(cuenta);
    console.log(`El cliente ${nombreCliente} ha pagado un total de: ${saldoAPagar}, ${cuenta} del saldo a pagar y ${cuenta*.03} de comisión`);
}
/**
 * opciones para la función callback
 * 1. Crear una función que calcule el saldo a pagar y pasarla como argumento.
 */
function addIVA(cuenta){
    return cuenta * 1.16; // Agrega un 16% de IVA al saldo
}
procesarPago("Juan Pérez", addIVA, 1000);

function comision (cuenta) {
    return cuenta * 1.03; // agrega 3% de comision al saldo 
}
procesarPago ("Alen", comision, 7000); 