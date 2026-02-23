const readline = require('readline');

const interfaz = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let mazo = [2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 10, 10, 11];
let manoJugador = [];
let manoDealer = [];
let contadorRondas = 1;

function sacarCarta() {
    return mazo[Math.floor(Math.random() * mazo.length)];
}

function calcularTotal(mano) {
    let total = mano.reduce((a, b) => a + b, 0);
    let numAses = mano.filter(carta => carta === 11).length;
    while (total > 21 && numAses > 0) {
        total -= 10;
        numAses--;
    }
    return total;
}

function iniciarJuego() {
    console.log("Bienvenido al juego. Vamos a repartir.");
    
    manoJugador = [sacarCarta(), sacarCarta()];
    manoDealer = [sacarCarta(), sacarCarta()];
    
    turnoJugador();
}

function turnoJugador() {
    let puntos = calcularTotal(manoJugador);
    
    console.log("\n--- Situacion actual ---");
    console.log("Tus cartas: " + manoJugador.join(", ") + " (Total: " + puntos + ")");
    console.log("La carta visible del dealer es: " + manoDealer[0]);

    if (puntos > 21) {
        console.log("Te has pasado de 21. Gana la casa.");
        return interfaz.close();
    }

    if (puntos === 21) {
        console.log("Tienes 21 exactos. Veamos que hace el dealer.");
        return finalizarJuego();
    }
    if (contadorRondas === 3) {
        console.log("Estas en tu tercera ronda de decision. Piensa bien si quieres arriesgarte o plantarte ahora.");
    }

    interfaz.question("¿Prefieres pedir otra carta (p) o plantarte (s)? ", (respuesta) => {
        if (respuesta.toLowerCase() === 'p') {
            manoJugador.push(sacarCarta());
            contadorRondas++;
            turnoJugador();
        } else {
            finalizarJuego();
        }
    });
}

function finalizarJuego() {
    let puntosJugador = calcularTotal(manoJugador);
    let puntosDealer = calcularTotal(manoDealer);

    console.log("\n--- Revelando cartas ---");
    while (puntosDealer < 17) {
        manoDealer.push(sacarCarta());
        puntosDealer = calcularTotal(manoDealer);
    }

    console.log("Tu puntuacion final: " + puntosJugador);
    console.log("Puntuacion del dealer: " + puntosDealer + " (Cartas: " + manoDealer.join(", ") + ")");

    if (puntosDealer > 21) {
        console.log("El dealer se ha pasado. Has ganado la partida.");
    } else if (puntosJugador > puntosDealer) {
        console.log("Felicidades, tu puntuacion es mas alta. Has ganado.");
    } else if (puntosJugador < puntosDealer) {
        console.log("El dealer tiene mejor mano. Has perdido esta vez.");
    } else {
        console.log("Ha sido un empate.");
    }

    interfaz.close();
}

iniciarJuego();