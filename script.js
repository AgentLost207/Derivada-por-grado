// Calcula la derivada de orden n y la evalúa en x=a
function derivar(){
  const funcion = document.getElementById("funcion").value;
  const a       = parseFloat(document.getElementById("valor").value);
  const orden   = parseInt(document.getElementById("orden").value);

  let derivada = funcion;

  // Aplicamos derivadas sucesivas
  try {
    for(let i = 0; i < orden; i++){
      derivada = math.derivative(derivada,"x").toString();
    }

    // Compilar y evaluar la derivada obtenida en x=a
    const f = math.parse(derivada).compile();
    const val = f.evaluate({x:a});

    document.getElementById("resultado").innerText =
      "f(" + "x)" + " derivada " + orden + "ª = " + derivada + "\n\nValor en x = " + a + " → " + val;

  } catch(e){
    document.getElementById("resultado").innerText = "⚠️ Error en la expresión.";
  }
}
