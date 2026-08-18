/**
 *Prompt 
 1. hay que asignar su uso a una variable para luego poder utilizar el valor ingresado por el usuario en el prompt.

 importante 
 no se recomienda su uso en aplicaciones en producción, ya que puede generar errores difíciles de detectar y corregir.
 bloquea el código, esto quiere decir que el código que este debajo de donde escribimos el uso de prompt no se va a ejercutar hasta que el usuario ingrese un valor en el prompt, y luego de que el usuario ingrese un valor, el código que este debajo del prompt se va a ejercutar.
 todo lo que ingresa mediante prompt siempre es información de tipo string
 */

 const edad = prompt("ingresa tu edad", 15); //
 //console.log(edad); 
 const name = prompt("Ingresa tu nombre")
 //console.log(name);
 //console.log("Hola soy " + name + " y tengo " + edad + " años")

 const serpel = prompt("Cuál es tu serie o película favorita?");
 const pers = prompt ("Cuál es tu personaje favorito de esa serie o película?");
 const porq = prompt ("Por qué es tu personaje favorito?");
 console.log ("Hola soy " + name + ", tengo " + edad + " años" + ", me gusta mucho " + serpel + ", mi personaje favorito es " + pers + " porque " + porq)