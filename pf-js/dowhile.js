/**
 * Do While
 * !El bucle do while siempre se ejecuta por lo menos una vez 
 * al ejecutar primero y luego evaluar te permite tener una ejecución garantiza 
 * resulta util para contraseñas 
 * 
 * !necesita un contador externo
 * !no debemos actualizar dicho contador
 * 
 */

let counter = 0 ;
do{
    console.log(counter);
    //operador de suma y asignación 
    counter += 20;
} while (counter <= 100);
counter = 1;

do {
    if(counter %2 == 0){
        console.log (`El número ${counter} es par`);
    } else {
        console.log(`El número ${counter} es impar`);
    }
    counter++; 
} while (counter < 200)