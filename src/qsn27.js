"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    stop() {
        console.log("Vehicle stopped.");
    }
}
class Car extends Vehicle {
    start() {
        console.log("Car started.");
    }
}
const car = new Car();
car.start();
car.stop();
//# sourceMappingURL=qsn27.js.map