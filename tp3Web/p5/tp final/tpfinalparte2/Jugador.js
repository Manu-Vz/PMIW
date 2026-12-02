class Jugador {
  altura = 40;
  ancho = 30;
  velocidad = 4;

  constructor(posX, posY) {
    this.x = posX;
    this.y = posY;
    //this.img = img
  }

  dibujar() {
    push();
    fill(0,255,0);
    circle(this.x * tamanioCasillaX - (tamanioCasillaX/2), this.y * tamanioCasillaY - (tamanioCasillaY/2), 20);
    pop();
  }
  
  moverArriba(){
    this.y --; 
  }
  moverAbajo(){
    this.y ++; 
  }
  moverDerecha(){
    this.x ++; 
  }
  moverIzquierda(){
    this.x --; 
  }
}
