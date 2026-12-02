class Enemigo {


  constructor(posX, posY) {
    this.posX = posX;
    this.direccion = random([0, 11]);
    this.posY = posY;
    // this.img = img;
    this.velocidad = 0.02;
  }

  dibujar() {
    push();
    fill(255, 0, 0);
    //image(this.img, this.posX*tamanioCasillaX-(tamanioCasillaX/2), this.posY*tamanioCasillaY-(tamanioCasillaY/2));
    circle(this.posX*tamanioCasillaX-(tamanioCasillaX/2), this.posY*tamanioCasillaY-(tamanioCasillaY/2), 20);
    pop();
  }

  actualizar() {
    if (this.direccion === 11) {
      this.posX = this.posX - 1 * this.velocidad;
      if (this.posX < -1) {
        this.posX = 11;
      }
    } else {
      this.posX = this.posX + 1 * this.velocidad;
      if (this.posX > 12) {
        this.posX = 0;
      }
    }
  }

  getX() {
    return this.posX;
  }
  getY() {
    return this.posY;
  }
}
