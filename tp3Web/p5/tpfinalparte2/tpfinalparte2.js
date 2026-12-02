// Manuel vasquez y Lisandro Scally
// Link al video por Manuel Vasquez: https://youtu.be/SZ12OvL6-2E
const casillas = 10;
const casillasY = 10;
const tamanioCasillaX = 80;
const tamanioCasillaY = 40;

const cantEnemigos = 25;

const tamBotonX = 150;
const tamBotonY = 65;

let menu;
let calculo;
let estado = 1;

let musicaFondo;

function preload() {
  musicaFondo = loadSound("./data/musica.wav");
}

function setup() {
  createCanvas(800, 400);
  juego = new Juego(cantEnemigos, estado, musicaFondo);
  juego.iniciarJuego();
  //jugador = new Jugador(5, 10);
  //iniciarEnemigos();
  calculo = new Calculos();
}


function draw() {
  juego.mostrarJuego();
  estado = juego.getEstado();
}

function keyPressed() {
  juego.moverJugador(keyCode);
}

function mouseClicked() {
  if (estado === 2 || estado === 1 || estado === 3) {
    if (calculo.mouseEstaDentroDe(width / 2, height / 4 * 3, tamBotonX, tamBotonY)) {
      if (estado === 3) {
        juego.resetearMenu();
        musicaFondo.stop();
      } else {
        if (estado === 1) {
          musicaFondo.stop()
          musicaFondo.loop();
        }
        juego.reiniciarJuego(); // vuelve al juego
      }
    }
  }

  //juego.click(width/2, height/4*3, tamBotonX, tamBotonY);
  window.addEventListener("message", function (event) {

    if (event.data === "APAGAR_SONIDO") {
      getAudioContext().suspend();
    }

    if (event.data === "ACTIVAR_SONIDO") {
      getAudioContext().resume();
    }

  });

}
