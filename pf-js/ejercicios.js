//Ejercicio 1
/** let num = prompt(`Ingresa un número positivo (0 no vale)`)

while(num <= 0){
    num = prompt("Número no válido. Por favor, ingresa un número positivo (mayor a 0):");
}
console.log ("Número aceptado = ", num);
alert(`Número aceptado = ${num}`) */
 let suma = 0 
 let num = prompt(`Ingresa un número para sumarlo`)

while(num !== 0) {
    if (num){
    suma += num;
    }
    num = prompt("Ingresa otro número para sumarlo, si quieres el resultado pon 0");
}
console.log ("Total = ", suma);
alert(`Total = ${suma}`);
