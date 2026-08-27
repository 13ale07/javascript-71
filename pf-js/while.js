/**
 * loops 
 * son estructuras de control 
 * Nos permiter repetir n cantidad de veces un bloque de código {}
 * 
 * ? Tenemos 3 grandes loops
 * ? While 
 * ? Do While 
 * ? For
 */

/** 
 * While 
 * Es loop que se ejecuta mientras una condicion sea verdadera 
 * En cuanto esta condicion se vuelve falsa se detiene
 * !importante 
 * ! Necesita un contador externo o una forma de parar
 * ! No olvidar actualizar el contador 
 * ! Puedes generar un bucle infinito
 */
// 1: Contador 
let counter = 0;

// 2. Iniciamos el bucle 
while(counter <= 100){
    console.log(counter);
    counter = counter +6;
}

/**
 * % operador módulo 
 * regresa el residuo de una división
 * ejemplo
 * 5%2=1
 * 6%2=0 
 */
counter = 0;

while(counter < 200){
    if (counter % 2 == 0 ) {
    console.log(`El número ${counter} es par`);
    } else {
        console.log(`El número ${counter} es impar`);
    }
    // operador de incremento suma 1 a el valor de la variable
    counter ++;
}