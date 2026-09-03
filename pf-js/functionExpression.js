// Function expression
const getTriangleArea = function(base, height) {
    return (base * height) / 2;
    }
    let area = getTriangleArea(20, 24);
    console.log(`El área del triángulo de base 20 y alttura 24 es: ${area}`);

    //Ejercicio 
    
    const evaluarSerie = function() {
  const limite = parseInt(prompt("Ingresa el número límite para la serie:"), 10);

  if (isNaN(limite) || limite < 1) {
    console.log("Por favor, ingresa un número entero válido mayor o igual a 1.");
    return;
  }

  for (let i = 1; i <= limite; i++) {
    if (i % 2 === 0) {
      console.log(`${i} es PAR`);
    } else {
      console.log(`${i} es IMPAR`);
    }
  }
};

// Ejemplo de ejecución:
evaluarSerie();