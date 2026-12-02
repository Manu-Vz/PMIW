let casillas = 10;
let casillasY = 10;
const tamanioCasillaX = 80;
const tamanioCasillaY = 40;
let jugador;

function setup() {
  createCanvas(800, 400);
  jugador = new Jugador(5, 10);
}


function draw() {
  background(125);
  dibujarCuadricula();
  jugador.dibujar();
}

function dibujarCuadricula() {
  for (let i = 0; i<width/casillas; i++) {
    stroke(255);
    strokeWeight(1);
    line(tamanioCasillaX*i, 0, tamanioCasillaX*i, height);
  }
  for (let y = 0; y<height/casillasY; y++) {
    line(0, tamanioCasillaY*y, width, tamanioCasillaY*y);
  }
}

function keyPressed() {
  if (keyCode === UP_ARROW) {
    jugador.moverArriba();
  }
  if (keyCode === DOWN_ARROW) {
    jugador.moverAbajo();
  }
  if (keyCode === LEFT_ARROW) {
    jugador.moverIzquierda();
  }
  if (keyCode === RIGHT_ARROW) {
    jugador.moverDerecha();
  }
}
