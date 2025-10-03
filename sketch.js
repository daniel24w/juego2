let gatitos = [];
let tulipanes = [];
let sonidosGatos = [];
let sonidosTulipanes = [];
let musicaFinal;

let juegoTerminado = false;
let corazonesFinal = [];

// ----------------------
// PRELOAD SONIDOS
// ----------------------
function preload() {
  sonidosGatos[0] = loadSound("gato1.mp3");
  sonidosGatos[1] = loadSound("gato2.mp3");
  sonidosGatos[2] = loadSound("gato3.mp3");

  sonidosTulipanes[0] = loadSound("tulipan1.mp3");
  sonidosTulipanes[1] = loadSound("tulipan2.mp3");
  sonidosTulipanes[2] = loadSound("tulipan3.mp3");

  musicaFinal = loadSound("amor.mp3");
}

// ----------------------
// SETUP
// ----------------------
function setup() {
  createCanvas(windowWidth, windowHeight);

  for (let i = 0; i < 3; i++) {
    gatitos.push(new Gato(random(width*0.1, width*0.9), random(height*0.2, height*0.8), i));
    tulipanes.push(new Tulipan(random(width*0.1, width*0.9), random(height*0.2, height*0.8), i));
  }
}

// ----------------------
// DRAW
// ----------------------
function draw() {
  background(255, 220, 240);

  if (juegoTerminado) {
    pantallaFinal();
    return;
  }

  // Mostrar gatitos
  for (let g of gatitos) {
    g.mover();
    g.mostrar();
  }

  // Mostrar tulipanes
  for (let t of tulipanes) {
    t.mostrar();
  }

  fill(120, 50, 90);
  textAlign(CENTER);
  textSize(width*0.05);
  text("Toca los gatitos 🐱 y tulipanes 🌷 para escuchar su música", width/2, height*0.08);

  if (gatitos.every(g => g.tocado) && tulipanes.every(t => t.tocado)) {
    juegoTerminado = true;

    // Detener todos los sonidos
    for (let s of sonidosGatos) s.stop();
    for (let s of sonidosTulipanes) s.stop();

    if (!musicaFinal.isPlaying()) musicaFinal.play();
  }
}

// ----------------------
// TOUCH STARTED
// ----------------------
function touchStarted() {
  if (juegoTerminado) return;

  for (let s of sonidosGatos) s.stop();
  for (let s of sonidosTulipanes) s.stop();

  for (let g of gatitos) {
    if (g.estaTocado(touchX, touchY)) {
      g.tocado = true;
      sonidosGatos[g.id].play();
    }
  }

  for (let t of tulipanes) {
    if (t.estaTocado(touchX, touchY)) {
      t.tocado = true;
      sonidosTulipanes[t.id].play();
    }
  }
}

// ----------------------
// CLASE GATO
// ----------------------
class Gato {
  constructor(x, y, id) {
    this.x = x;
    this.y = y;
    this.size = width*0.1;
    this.vx = random(-2, 2);
    this.vy = random(-2, 2);
    this.id = id;
    this.tocado = false;
  }

  mover() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > width - this.size) this.vx *= -1;
    if (this.y < 0 || this.y > height - this.size) this.vy *= -1;
  }

  mostrar() {
    push();
    translate(this.x, this.y);
    stroke(0);
    fill(this.tocado ? color(200, 100, 255) : color(255, 180, 220));
    ellipse(0, 0, this.size, this.size); // cabeza
    ellipse(-this.size*0.3, -this.size*0.3, this.size*0.35, this.size*0.35); // oreja izq
    ellipse(this.size*0.3, -this.size*0.3, this.size*0.35, this.size*0.35); // oreja der
    fill(0);
    ellipse(-this.size*0.15, -this.size*0.05, this.size*0.12, this.size*0.15); // ojo izq
    ellipse(this.size*0.15, -this.size*0.05, this.size*0.12, this.size*0.15); // ojo der
    fill(255, 100, 150);
    triangle(-this.size*0.1, this.size*0.1, this.size*0.1, this.size*0.1, 0, this.size*0.2); // nariz
    pop();
  }

  estaTocado(mx, my) {
    return dist(mx, my, this.x, this.y) < this.size / 2;
  }
}

// ----------------------
// CLASE TULIPAN
// ----------------------
class Tulipan {
  constructor(x, y, id) {
    this.x = x;
    this.y = y;
    this.size = width*0.08;
    this.id = id;
    this.tocado = false;
  }

  mostrar() {
    push();
    translate(this.x, this.y);
    stroke(0);
    fill(0, 200, 0);
    rect(-this.size*0.08, 0, this.size*0.15, this.size*0.6);
    fill(this.tocado ? color(255, 150, 200) : color(255, 100, 150));
    ellipse(0, -this.size*0.15, this.size, this.size);
    pop();
  }

  estaTocado(mx, my) {
    return dist(mx, my, this.x, this.y) < this.size / 2;
  }
}

// ----------------------
// CLASE CORAZÓN FINAL
// ----------------------
class CorazonFinal {
  constructor() {
    this.x = random(width);
    this.y = height + random(20, 100);
    this.size = random(width*0.05, width*0.1);
    this.speed = random(1, 3);
    this.alpha = 200;
  }

  mover() {
    this.y -= this.speed;
    this.alpha -= 1;
  }

  mostrar() {
    fill(255, 100, 180, this.alpha);
    noStroke();
    beginShape();
    vertex(this.x, this.y);
    bezierVertex(this.x - this.size/2, this.y - this.size/2,
                 this.x - this.size, this.y + this.size/3,
                 this.x, this.y + this.size);
    bezierVertex(this.x + this.size, this.y + this.size/3,
                 this.x + this.size/2, this.y - this.size/2,
                 this.x, this.y);
    endShape(CLOSE);
  }
}

// ----------------------
// PANTALLA FINAL
// ----------------------
function pantallaFinal() {
  background(255, 150, 200);
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(width*0.08);
  text("💖 Gracias por jugar, mi amor 💖", width/2, height/2);
  textSize(width*0.05);
  text("Eres mi gatita favorita 🐱🌷", width/2, height/2 + height*0.08);

  // Generar corazoncitos flotando
  if (frameCount % 5 === 0) {
    corazonesFinal.push(new CorazonFinal());
  }

  // Mostrar y mover corazoncitos
  for (let i = corazonesFinal.length - 1; i >= 0; i--) {
    corazonesFinal[i].mover();
    corazonesFinal[i].mostrar();
    if (corazonesFinal[i].alpha <= 0) {
      corazonesFinal.splice(i, 1);
    }
  }
}