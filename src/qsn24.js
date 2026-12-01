"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Instrument {
    play() {
        console.log("The instrument plays a sound.");
    }
}
class Guitar extends Instrument {
    play() {
        console.log("Strumming the guitar.");
    }
}
class Piano extends Instrument {
    play() {
        console.log("Playing the piano keys.");
    }
}
class Drum extends Instrument {
    play() {
        console.log("Beating the drum.");
    }
}
new Guitar().play();
new Piano().play();
new Drum().play();
//# sourceMappingURL=qsn24.js.map