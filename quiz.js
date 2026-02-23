const readline = require('readline');

const interfaz = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let puntos = 0;
let indicePregunta = 0;
const cuestionario = [
    {
        pregunta: "Cual es la capital de Italia?",
        opciones: "a) Milan\nb) Roma\nc) Venecia",
        correcta: "b"
    },
    {
        pregunta: "Como se llama el satelite natural de la Tierra?",
        opciones: "a) La Luna\nb) Marte\nc) Europa",
        correcta: "a"
    },
    {
        pregunta: "Cuantos dias tiene un año bisiesto?",
        opciones: "a) 365\nb) 364\nc) 366",
        correcta: "c"
    }
];

function iniciarQuiz() {
    console.log("Hola! Vamos a jugar un rato. Te voy a ir haciendo unas preguntas.");
    lanzarPregunta();
}

function lanzarPregunta() {
    if (indicePregunta < cuestionario.length) {
        let actual = cuestionario[indicePregunta];
        
        console.log("\n--- Vamos con la pregunta " + (indicePregunta + 1) + " ---");
        console.log(actual.pregunta);
        console.log(actual.opciones);

        interfaz.question("Que letra crees que es la buena? ", (respuesta) => {
            verificarRespuesta(respuesta.toLowerCase().trim(), actual.correcta);
        });
    } else {
        terminarJuego();
    }
}

function verificarRespuesta(respuesta, correcta) {
    if (respuesta === correcta) {
        console.log("Respuesta correcta. Bien hecho.");
        puntos++;
    } else {
        console.log("Pues no... la respuesta correcta era la: " + correcta);
    }
    
    indicePregunta++;
    lanzarPregunta();
}

function terminarJuego() {
    console.log("\n--- Hemos terminado por hoy ---");
    console.log("Has sacado " + puntos + " puntos de los " + cuestionario.length + " posibles.");
    
    if (puntos === cuestionario.length) {
        console.log("Has clavado todas las respuestas. Eres un crack.");
    } else if (puntos >= 1) {
        console.log("No esta mal, pero seguro que la proxima vez lo haces mejor.");
    } else {
        console.log("Vaya, parece que hoy no es tu dia. Sigue practicando.");
    }
    
    interfaz.close();
}

iniciarQuiz();