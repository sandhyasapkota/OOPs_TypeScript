class Instrument {
  play(): void {
    console.log("The instrument plays a sound.");
  }
}

class Guitar extends Instrument {
  override play(): void {
    console.log("Strumming the guitar.");
  }
}

class Piano extends Instrument {
  override play(): void {
    console.log("Playing the piano keys.");
  }
}

class Drum extends Instrument {
  override play(): void {
    console.log("Beating the drum.");
  }
}

new Guitar().play();
new Piano().play();
new Drum().play();
