// IAT 806 · In-class · 00 STARTER
// ------------------------------------------------------------
// Creatures that wander around, chase the mouse when it comes
// close, and run away when you click near them.
//
// This sketch WORKS. That is not the question today.
// The question is: what happens when we have to change it?
// State machine: graph showing flow of state to state
// ------------------------------------------------------------

let creatures = [];

function setup() {
  createCanvas(600, 400);
  for (let i = 0; i < 20; i++) {
    let type;
    if (random() < 0.5) {
      type = "brave";
    } else {
      type = "timid";
    }
    creatures.push(
      new Creature(random(width), random(height), type, mouseX, mouseY),
    );
  }
}

function draw() {
  background(240);
  for (let c of creatures) {
    c.update(mouseX, mouseY);
    c.show(mouseX, mouseY);
  }

  noStroke();
  fill(0);
  textSize(12);
  text("move the mouse near them · click to scare them", 10, 20);
}

function mousePressed() {
  for (let c of creatures) {
    if (dist(c.x, c.y, mouseX, mouseY) < 150) {
      c.state = STATES.fleeing;
    }
  }
}

const STATES = {
  wandering: "wandering",
  chasing: "chasing",
  fleeing: "fleeing",
  sleeping: "sleeping",
};

class Creature {
  constructor(x, y, type, coordsX, coordsY) {
    this.x = x;
    this.y = y;
    this.type = type;
    this.state = STATES.wandering;
  }

  update(trackX, trackY) {
    let d = dist(this.x, this.y, trackX, trackY);

    switch (this.state) {
      case STATES.wandering:
        this.x += random(-2, 2);
        this.y += random(-2, 2);
        if (d < 100) {
          this.state = STATES.chasing;
        }
        break;
      case STATES.chasing:
        let speed = 0.05;
        if (this.type === "brave") {
          speed = 0.05;
        } else if (this.type === "timid") {
          speed = 0.015;
        }
        this.x = lerp(this.x, trackX, speed);
        this.y = lerp(this.y, trackY, speed);
        if (d > 150) {
          this.state = STATES.wandering;
        }
        break;
      case STATES.fleeing:
        let angle = atan2(this.y - trackY, this.x - trackX);
        let fleeingSpeed = 2;
        if (this.type === "brave") {
          fleeingSpeed = 2;
        } else if (this.type === "timid") {
          fleeingSpeed = 5;
        }
        this.x += cos(angle) * fleeingSpeed;
        this.y += sin(angle) * fleeingSpeed;
        if (d > 200) this.state = STATES.wandering;
        break;
    }

    this.x = constrain(this.x, 15, width - 15);
    this.y = constrain(this.y, 15, height - 15);
  }

  show(trackX, trackY) {
    stroke(0);
    strokeWeight(1);
    if (this.state === STATES.fleeing) {
      fill(255, 90, 90);
    } else if (this.type === "brave") {
      fill(255, 200, 0);
    } else if (this.type === "timid") {
      fill(140, 190, 255);
    }
    circle(this.x, this.y, 30);

    // the eye looks at the tracking coords
    let angle = atan2(trackY - this.y, trackX - this.x);
    fill(255);
    circle(this.x + cos(angle) * 6, this.y + sin(angle) * 6, 12);
    fill(0);
    circle(this.x + cos(angle) * 8, this.y + sin(angle) * 8, 5);
  }
}

class Ball {
  constructor() {
    this.x = Math.random() * width;
    
  }
}