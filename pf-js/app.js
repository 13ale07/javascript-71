// Condicionales 
/** 
 * Los condicionales son unas serie de condicionespar que algo suceda
 * 
 * En programación para el manejo de estas condiciones tenemos:
 * 
 * !El boque if else 
 * ?bloque if preguta por una condición, en caso de que esta condición sea verdadera ejecuta un bloque de código. 
 * else maneja la ejecución de código en caso negativo 
 * 
 * !if 
 * ?si se cumple la condición el código avanza si no, termina 
 * 
 * !Convertir de texto a número
 * 
 * !Else if 
 * nos permite evaluar infitito numero de condiciones 
 * siempre tiene que ir asociado a un if 
 * 
 * 
 */

const bithDate = prompt ("¿En qué año naciste?");
let birthDateMinus2026 =2026 - Number(bithDate); 
console.log("Tienes " + birthDateMinus2026 + " años")


/**
 * todo Operadores Lógicos
 * Nos sirven pra hacer operaciones cuyo resultado es verdadero o falso 
 * ? == es el símbolo de igualdad en programación
 
 * !Mayor que >
 * 2 > 1 == Verdadero
 * 1 > 2 == Falso 
 * 0 > 0 == falso 
 * 
 * !Menor que >
 * 2 < 1 == Falso 
 * 3 < 5 == Verdadero 
 * 2 < 2 == Falso 
 * 
 *!Igua a ==
 2 == 2 == Verdadero 
 3 ==1 == Falso 
* !Mayor o igual que >=
 2 >= 2 == Verdadero 
 2 >= 1 == Veradadero 
 2 >= 3 == Falso 

 *!Menor o igual que <= 
 4 <= 4 == Verdadero 
 4 <= 5 == Verdadero 
 7 <= 5 == Falso

 *! Diferente de !=
 5 != 4 == Verdadero 
 5 != 5 == Falso 
 99 !=  100 == Verdadero 
 
 *!Negación (not) !
 !verdadero == Falso 
 !Falso == Verdadero
 !(4 <= 4)
 
 */


if (birthDateMinus2026 >= 18) {alert ("bienvenido eres mayor de edad")
} else{alert("Aún no puedes pasar, vuelve cuando tengas 18")};

if (birthDateMinus2026 >= 18) {alert ("bienvenido eres mayor de edad")
} else if (birthDateMinus2026 <= 3){"Eres un bebé"}
else  (birthDateMinus2026 >=6) {
"Estas en la escuela"};

