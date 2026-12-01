"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    move() {
        console.log("The vehicle moves.");
    }
}
class Car extends Vehicle {
    move() {
        console.log("The car drives on the road.");
    }
}
class Bike extends Vehicle {
    move() {
        console.log("The bike rides on the road.");
    }
}
class Airplane extends Vehicle {
    move() {
        console.log("The airplane flies through the air.");
    }
}
new Car().move();
new Bike().move();
new Airplane().move();
//# sourceMappingURL=qsn19.js.map