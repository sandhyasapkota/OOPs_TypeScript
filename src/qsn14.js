"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Device {
    turnOn() {
        console.log("Device is turned on.");
    }
}
class Laptop extends Device {
}
class Mobile extends Device {
}
new Laptop().turnOn();
new Mobile().turnOn();
//# sourceMappingURL=qsn14.js.map