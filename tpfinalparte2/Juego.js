class Juego {

  constructor(cantE, estado) {
    this.posJ_X = 5;
    this.posJ_Y = 10;
    this.jugador = new Jugador(5, 10);
    this.enemigos = [];
    this.cantidadEnemigos = cantE;
    this.estado = estado;
    this.nueEstado = estado;
    this.calculo = new Calculos();
    this.transicion = false;
    this.transparencia = 0;
  }


  mostrarJuego() {
    if (!this.transicion) {
      if (this.estado === 0) {
        background(125);
        this.dibujarCuadricula();
        this.jugador.dibujar();
        this.actualizarEnemigos();
      }
      if (this.estado === 1) {
        background(0);
        push();
        fill(255);
        textSize(32);
        textAlign(CENTER);
        text("Juego Frogger", width/2, height/6);
        text("Instrucciones: Usa las flechas (← ↑ ↓ →) para \nmoverte, si llegas hasta la meta ganas.", width/2,height/2.5);
        text("Juego creado por Manuel Vasquez y lisandro Scally", width/2, (height/6)*5.7);
        fill(0, 255, 0);
        rectMode(CENTER);
        rect(width/2, (height/4) * 3, tamBotonX, tamBotonY);
        fill(0);
        textSize(24);
        text("Jugar", width/2, ((height/4) * 3)+7);
        pop();
      }
      if (this.estado === 2) {
        background(0);
        push();
        fill(255);
        textSize(32);
        textAlign(CENTER);
        text("Perdiste", width/2, height/2);
        fill(0, 255, 0);
        rectMode(CENTER);
        rect(width/2, (height/4) * 3, tamBotonX, tamBotonY);
        fill(0);
        textSize(24);
        text("¿Reintentar?", width/2, ((height/4) * 3)+7);
        pop();
      } if (this.estado === 3) {
        background(0);
        push();
        fill(255);
        textSize(32);
        textAlign(CENTER);
        text("ganaste", width/2, height/2);
        fill(0, 255, 0);
        rectMode(CENTER);
        rect(width/2, (height/4) * 3, tamBotonX, tamBotonY);
        fill(0);
        textSize(24);
        text("Menu", width/2, ((height/4) * 3)+7);
        pop();
      }
    } else {
      this.actualizarEstado(this.nueEstado);
    }
  }
  getEstado() {
    return this.estado;
  }

  dibujarCuadricula() {
    push();
    for (let i = 0; i<width/casillas; i++) {
      stroke(255, 255, 255, 75);
      strokeWeight(1);
      line(tamanioCasillaX*i, 0, tamanioCasillaX*i, height);
    }
    for (let y = 0; y<height/casillasY; y++) {
      line(0, tamanioCasillaY*y, width, tamanioCasillaY*y);
    }
    fill(0, 255, 0, 75);
    rect(0, 0, width, tamanioCasillaY);
    fill(255);
    textAlign(CENTER);
    textSize(20);
    text("Meta", width/2, tamanioCasillaY/2+10);
    pop();
  }


  iniciarJuego() {
    this.jugador = new Jugador(this.posJ_X, this.posJ_Y);
    this.borrarEnemigos();
    this.iniciarEnemigos();
    this.transparencia = 0;
  }

  reiniciarJuego() {
    this.jugador.volverAlInicio(this.posJ_X, this.posJ_Y);
    this.borrarEnemigos();
    this.iniciarEnemigos();
    this.transparencia = 0;
    this.estado = 0;
  }
  
  resetearMenu(){
    this.estado = 1;
    this.nueEstado = 1;
    this.transicion = false;
    this.transparencia = 0;
  }

  iniciarEnemigos() {
    for (let i=0; i<cantEnemigos; i++) {
      this.enemigos.push(new Enemigo(int(random(0, 11)), int(random(2, 10))));
    }
  }

  borrarEnemigos() {
    for (let i = 0; i< this.enemigos.length; i++) {
      this.enemigos.pop();
    }
  }

  actualizarEnemigos() {
    for (let i=0; i<this.enemigos.length; i++) {
      this.enemigos[i].actualizar();
      this.enemigos[i].dibujar();
      if (this.calculo.choco(this.enemigos[i].getX(), this.enemigos[i].getY(), this.jugador.getX(), this.jugador.getY(), 10, 10)) {
        this.actualizarEstado(2);// Actualizo que perdio
      }
    }
  }

  actualizarEstado (nueEstado) {
    this.nueEstado = nueEstado;
    this.transicion = true;
    push();
    noStroke();
    fill(0, 0, 0, this.transparencia);
    rect(0, 0, width, height);
    this.transparencia++;
    pop();
    if (this.transparencia === 127) {
      this.estado = this.nueEstado;
      this.transicion = false;
    }
  }

  moverJugador(keyApretada) {
    switch(keyApretada) {
    case LEFT_ARROW:
      this.jugador.moverIzquierda();
      break;
    case RIGHT_ARROW:
      this.jugador.moverDerecha();
      break;
    case DOWN_ARROW:
      this.jugador.moverAbajo();
      break;
    case UP_ARROW:
      this.jugador.moverArriba();
      if (this.jugador.getY() === 1) {
        this.actualizarEstado(3); // Gano
      }
      break;
    }
  }
}
