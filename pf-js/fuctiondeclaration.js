function saludar (){ //Definir función 
    //Cuerpo de la función 
    console.log ("Hola");

}

//usar la función (invocar o llamar)
saludar();
saludar();
saludar();

// funcion con parametros 
function saludarConNombre (name, edad){
    console.log(`Hola ${name} mucho gusto no sabía que tenías ${edad} años`);
}

saludarConNombre ("Alen", "28");
saludarConNombre ("Ricardo", "28");
saludarConNombre (27, "enrique");
saludarConNombre ("32", "Alen");
saludarConNombre ("Juan", "84");
saludarConNombre ("Pedro", "78");

//función que retorna algo
// !Importante, cunado usamos return, termina la ejecución de la función y el valor retornado debe ser ocupado o nunca lo vamos a ver 
function multiplytonumbers(a,b) {
    if(typeof a == "number" && typeof b == "number"){
        // expresión es cualquier operación que retorne un valor 
        return a * b;
    }else {
        return "Por favor envía 2 números";
    }
    console.log("nunca me vas a ver");
}

//aquí no voy a ver nada 
multiplytonumbers(2,3)

//imprimiendo el valor de retorno en consola 
console.log(multiplytonumbers(3,5));
console.log(multiplytonumbers(3, "alen"));