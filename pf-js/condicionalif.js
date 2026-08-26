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

 *! And && 
 es un operador que devuelve ?verdadero soo si ambos lados de la exprecion son verdaderos 
 si un lado es falso, todo el resultado se vuelve falso 
  *!Verdadero && Verdadero == Verdadero
  *? Verdadero && Falso == Falso
  *Todo Falso && Verdadero == Falso
  *
  * or || Es un operador que devuelve 
  * ? Falso si ambos lados de la expresion son falsos 
  * ?Si un lado de la expresión es Verdadero devuelve verdadero 
  * verdadero || Falso == Verdadero 
  * Falso || Verdadero == Verdadero
  * Falso || Falso == Falso 
  * 
  * age>=6 && age <= 12
  * age 7 == Verdadero 
  * age 15 == falso 
  * age 5 == falso 
  * 
  * edad > 20 || age < 100 
  * age == 101 == Verdadero 
  * age 15 == verdadero 
  *  */


if (birthDateMinus2026 >= 18) {alert ("bienvenido eres mayor de edad")
} else{alert("Aún no puedes pasar, vuelve cuando tengas 18")};

if (birthDateMinus2026 >= 18) {alert ("bienvenido eres mayor de edad")
} else if (birthDateMinus2026 <= 3){"Eres un bebé"}
else  (birthDateMinus2026 >=6{
"Estas en la escuela"};

if (age >= 18) {
  alert("birnvenido eres mayor de edad")
} else if ( age )

