function secretNumber() {
    return Math.floor(Math.random() * 100) + 1;
} // Genera un número aleatorio entre 1 y 100

const checkGuess = function(guess) {
    const secret = secretNumber();
    if (guess === secret) {
        console.log(`¡Felicidades! Adivinaste el número secreto: ${secret}`);
    } else if (guess < secret) {
        console.log(`Lo siento, el número secreto es menor. Intenta de nuevo.`);
    } else if (guess > secret) {
        console.log(`Lo siento, el número secreto es mayor. Intenta de nuevo.`);
    } else {
        console.log(`Lo siento, el número secreto es ${secret}. Intenta de nuevo.`);
    }
};

// Ejemplo de ejecución:
const userGuess = parseInt(prompt("Adivina el número secreto (entre 1 y 100):"), 10);
if (!isNaN(userGuess) && userGuess >= 1 && userGuess <= 100) {
    checkGuess(userGuess);
} else {
    console.log("Por favor, ingresa un número válido entre 1 y 100.");
}