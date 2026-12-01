"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Car {
    brand;
    speed;
    constructor(brand, speed) {
        this.brand = brand;
        this.speed = speed;
    }
    start() {
        console.log(`${this.brand} car started.`);
    }
}
const car = new Car("Toyota", 180);
car.start();
//# sourceMappingURL=qsn35.js.map