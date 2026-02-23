const readline = require('readline');

const interfaz = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const numeroOculto = Math.floor(Math.random() * 10) + 1;
let intentos = 0;

function iniciarDuelo() {
    console.log("He pensado un numero entre el 1 y el 10.");
    console.log("Crees que puedes adivinarlo en pocos intentos?");
    pedirNumero();
}

function pedirNumero() {
    interfaz.question("\nCual crees que es el numero? ", (entrada) => {
        const suposicion = parseInt(entrada);
        intentos++;

        if (suposicion === numeroOculto) {
            
         
            const elogio = (intentos === 1) ? "un genio total" : "bueno, nada mal";
            
            console.log("Exacto! Era el " + numeroOculto + ".");
            console.log("Te ha tomado " + intentos + " intentos. Eres " + elogio + ".");
            
            interfaz.close();
        } else {

            if (suposicion < numeroOculto) {
                console.log("Te has quedado corto, el numero es mas alto.");
            } else {
                console.log("Te has pasado, el numero es mas bajo.");
            }
            
            console.log("Intentalo de nuevo.");
            pedirNumero();
        }
    });
}

iniciarDuelo();