class Jugador {
  constructor(posX, posY) {
    this.x = posX;
    this.y = posY;
    //this.img = img
  }

  dibujar() {
    push();
    fill(0, 255, 0);
    circle(this.x * tamanioCasillaX - (tamanioCasillaX/2), this.y * tamanioCasillaY - (tamanioCasillaY/2), 20);
    pop();
  }

  moverArriba() {
    this.y --;
  }
  moverAbajo() {
    this.y ++;
  }
  moverDerecha() {
    this.x ++;
  }
  moverIzquierda() {
    this.x --;
  }
  choco(posX, posY) {
    if (dist(this.x*80, this.y*40, posX*80, posY*40) < 20)//Radio entre los enemigos y el jugador
    {
      perdiste();
    }
  }
  getX(){
    return this.x;
  }
  getY(){
    return this.y;
  }
  
  volverAlInicio(posX, posY){
    this.x = posX;
    this.y = posY;
  }
}
