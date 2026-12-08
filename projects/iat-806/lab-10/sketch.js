// IAT 806 · Lab 10 · Designing for Change
// ------------------------------------------------------------
// Creatures that wander around, chase the mouse when it comes
// close, and run away when you click near them.
//
// The type checks are gone: each creature has a personality
// (see personalities.js) and asks it how to chase and flee.
// State machine: graph showing flow of state to state
// ------------------------------------------------------------

let creatures = [];

// NEW (idea 2, react to something else): food
let food = null; // no food yet

function setup() {
  let canvas = createCanvas(600, 400);
  canvas.parent("sketch-holder");
  for (let i = 0; i < 20; i++) {
    creatures.push(
      new Creature(random(width), random(height), randomPersonality()),
    );
  }
}

function draw() {
  background(240);
  let mouse = { x: mouseX, y: mouseY };

  // NEW (idea 2): draw the food so you can see it
  if (food !== null) {
    stroke(0);
    strokeWeight(1);
    fill(120, 200, 90);
    circle(food.x, food.y, 14);
  }

  // NEW (idea 2): each creature gets its own target, the food
  // if it's closer, the mouse if not. Creature doesn't change.
  for (let c of creatures) {
    let target = mouse;
    if (
      food !== null &&
      dist(c.x, c.y, food.x, food.y) < dist(c.x, c.y, mouse.x, mouse.y)
    ) {
      target = food;
    }
    c.update(target);
    c.show(target);
  }

  noStroke();
  fill(0);
  textSize(12);
  text("move the mouse near them · click to scare them · press f to drop food · press p to shuffle personalities", 10, 20);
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
  // NEW (idea 1, a new state): dizzy, after they finish fleeing
  dizzy: "dizzy",
  // NEW (bonus, a state only one personality goes into): dancing.
  // Only Brave creatures ever do this.
  dancing: "dancing",
};

class Creature {
  constructor(x, y, personality) {
    this.x = x;
    this.y = y;
    this.personality = personality;
    this.state = STATES.wandering;
  }

  update(target) {
    let d = dist(this.x, this.y, target.x, target.y);

    switch (this.state) {
      case STATES.wandering:
        this.x += random(-2, 2);
        this.y += random(-2, 2);
        if (d < 100) {
          this.state = STATES.chasing;
        }
        break;

      case STATES.chasing:
        this.personality.chase(this, target);
        if (d > 150) {
          this.state = STATES.wandering;
        }
        // NEW (bonus, dancing): the way in. Brave creatures that are
        // chasing sometimes stop to dance. Nobody else can.
        else if (this.personality instanceof Brave && random() < 0.01) {
          this.state = STATES.dancing;
          this.danceCenterX = this.x;
          this.danceCenterY = this.y;
          this.danceAngle = 0;
        }
        break;

      // NEW (bonus, dancing): spin in a little circle around the spot
      // where they started. One full spin, then back to chasing (the way out).
      case STATES.dancing:
        this.danceAngle += 0.15;
        this.x = this.danceCenterX + cos(this.danceAngle) * 15;
        this.y = this.danceCenterY + sin(this.danceAngle) * 15;
        if (this.danceAngle > TWO_PI) {
          this.state = STATES.chasing;
        }
        break;

      case STATES.fleeing:
        this.personality.flee(this, target);
        // NEW (idea 1): the way in. Once they're far enough away,
        // they go dizzy instead of straight back to wandering.
        if (d > 200) {
          this.state = STATES.dizzy;
        }
        break;

      // NEW (idea 1): dizzy creatures stumble around, and each
      // frame have a small chance to recover (the way out).
      case STATES.dizzy:
        this.x += random(-4, 4);
        this.y += random(-4, 4);
        if (random() < 0.02) {
          this.state = STATES.wandering;
        }
        break;
    }

    // NEW (bonus, own size): keep the whole body on the canvas,
    // whatever size the personality is
    let r = this.personality.size / 2;
    this.x = constrain(this.x, r, width - r);
    this.y = constrain(this.y, r, height - r);
  }

  show(target) {
    stroke(0);
    strokeWeight(1);
    if (this.state === STATES.fleeing) {
      fill(255, 90, 90);
    } else if (this.state === STATES.dizzy) {
      // NEW (idea 1): dizzy creatures turn pink
      fill(255, 160, 220);
    } else if (this.state === STATES.dancing) {
      // NEW (bonus, dancing): dancing creatures turn orange
      fill(255, 140, 0);
    } else {
      fill(this.personality.color);
    }
    // NEW (bonus, own size): the body size comes from the personality,
    // and the eye scales with it (it was all drawn for size 30 before)
    let size = this.personality.size;
    let k = size / 30;
    circle(this.x, this.y, size);

    // the eye looks at the target
    let angle = atan2(target.y - this.y, target.x - this.x);
    fill(255);
    circle(this.x + cos(angle) * 6 * k, this.y + sin(angle) * 6 * k, 12 * k);
    fill(0);
    circle(this.x + cos(angle) * 8 * k, this.y + sin(angle) * 8 * k, 5 * k);
  }
}

// NEW (idea 2): press f to drop food where the mouse is
function keyPressed() {
  if (key === "f") {
    food = { x: mouseX, y: mouseY };
  }
  // NEW (bonus, shuffle): press p to give every creature a new
  // random personality while the sketch is running
  if (key === "p") {
    for (let c of creatures) {
      c.personality = randomPersonality();
    }
  }
}
