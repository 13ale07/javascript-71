/**
Switch
*Es una estructura de control ondicional 
*n Pero a diferencia del if no se basa en valores de verdad o de falso 
* Si no que se basa en opciones 
* ?nos permite tener multiples opciones 
* ?y con base en la opción seleccionada ejecutar un bloque de código 
* ? tiene una respuesta por default, por si la opción ingresada no esta en la lista 
* ? se divide en casos 
* ?cada caso lleva su bloque de códigos y debe llevar la finalizar 
* ? la palabra break 
* 
* Nota: 
* Expresiones en programasion son todo aquello que genera un valor 
* ejemplos: una suma, una variable, usar una función, texto, numero
*  DEclaraciones (statements): no genera valor y por lo general son estructuras de control o bucles 
*  Ejemplos: el if, switch, for, while 
*/

// let month = prompt("Escribe el mes que te gustaría ver"); 
//switch (month){
    //case  "Enero":
      //  alert ("El mes de enero es el primer mes del año");
      //  break;
       // case  "Febrero":
       // alert (`El mes ${month} es el segundo mes del año`);
       // break; 
       // case "Marzo":
        //alert (`El mes ${month} es el tercer mes del año`);
      //  break;
       // case "Abril":
       // case "Marzo":
           // console.log("Abril y Marzo");
           // break;
         //   default:
               // alert("El mes seleccionado no aplica");
//}
let capital = prompt(`Selecciona uno de los siguientes países
    1. Canada
    2. USA 
    3. Mexico 
    4. Belice
    5. Bahamas
    6. Barbados
    7. Guatemala
    8. Honduras
    9. Nicaragua
    10. Panamá
    `)
    switch (capital) {
        case "Canada":
            alert(`La capital de ${capital} es Ottawa`);
            break;
        case "USA":
            alert(`La capital de ${capital} es Washington D.C.`);
            break;
        case "Mexico":
            alert(`La capital de ${capital} es CDMX`);
            break;
        case "Belice": 
        alert(`La capital de ${capital} es Belmopán`);
            break;
        case "Bahamas":
            alert(`La capital de ${capital} es Nasáu`);
            break;
        case "Barbados":
            alert(`La capital de ${capital} es Bridgetown`);
            break;
        case "Guatemala":
            alert(`La capital de ${capital} es Ciudad de Guatemala`);
            break;
        case "Honduras":
            alert(`La capital de ${capital} es Tegucigalpa`);
            break;
        case "Nicaragua":
            alert(`La capital de ${capital} es Managua`);
            break;
        case "Panama":
            alert(`La capital de ${capital} es Ciudad de Panama`);
            break;
        
            
    }   