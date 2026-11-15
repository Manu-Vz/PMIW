class Calculos {
  mouseEstaDentroDe(x, y, ancho, alto) {

    return ((mouseX > x-ancho/2 && mouseX < x + ancho/2) &&
      (mouseY > y-alto/2 && mouseY < y + alto/2));
  }

  distancia(x1, y1, x2, y2) {
    return dist(x1*tamanioCasillaX, y1*tamanioCasillaY, x2*tamanioCasillaX, y2*tamanioCasillaY)
  }

  choco(x1, y1, x2, y2, radio1, radio2) {
    return (this.distancia(x1, y1, x2, y2) < radio1 +radio2);
  }
}
