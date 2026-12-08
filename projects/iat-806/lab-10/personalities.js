// IAT 806 · Lab 10 · personalities
// ------------------------------------------------------------
// Each creature has a personality: an object that knows how to
// chase(), how to flee(), and what color it is. The creature
// never checks which one it has. It just asks its personality.
// ------------------------------------------------------------

// What every personality has: a color, a flee speed, a chase(),
// and a flee() that runs straight away from the target.
// NEW (bonus, own size): every personality also has a size now,
// which show() uses instead of a fixed 30.
class Personality {
  constructor(color, fleeSpeed, size) {
    this.color = color;
    this.fleeSpeed = fleeSpeed;
    this.size = size;
  }

  chase(creature, target) {
    creature.x = lerp(creature.x, target.x, 0.05);
    creature.y = lerp(creature.y, target.y, 0.05);
  }

  flee(creature, target) {
    let angle = atan2(creature.y - target.y, creature.x - target.x);
    creature.x += cos(angle) * this.fleeSpeed;
    creature.y += sin(angle) * this.fleeSpeed;
  }
}

// Brave: yellow, chases fast, flees slowly
class Brave extends Personality {
  constructor() {
    super([255, 200, 0], 2, 38); // NEW (bonus, own size): brave ones are big
  }

  chase(creature, target) {
    creature.x = lerp(creature.x, target.x, 0.05);
    creature.y = lerp(creature.y, target.y, 0.05);
  }
}

// Timid: blue, chases slowly, flees fast
class Timid extends Personality {
  constructor() {
    super([140, 190, 255], 5, 22); // NEW (bonus, own size): timid ones are small
  }

  chase(creature, target) {
    creature.x = lerp(creature.x, target.x, 0.015);
    creature.y = lerp(creature.y, target.y, 0.015);
  }
}

// NEW (idea 3, a new personality): Shy.
// Pink and flees fairly fast. It comes closer when chasing,
// but stops 70 pixels away from the target.
class Shy extends Personality {
  constructor() {
    super([255, 150, 200], 4, 28); // NEW (bonus, own size): shy ones are in between
  }

  chase(creature, target) {
    if (dist(creature.x, creature.y, target.x, target.y) > 70) {
      creature.x = lerp(creature.x, target.x, 0.03);
      creature.y = lerp(creature.y, target.y, 0.03);
    }
  }
}

// Picks a personality at random.
// NEW (idea 3): Shy added to the list.
function randomPersonality() {
  return random([new Brave(), new Timid(), new Shy()]);
}
