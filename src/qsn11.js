"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    brand;
    speed;
    constructor(brand, speed) {
        this.brand = brand;
        this.speed = speed;
    }
}
class Car extends Vehicle {
    numberOfDoors;
    constructor(brand, speed, numberOfDoors) {
        super(brand, speed);
        this.numberOfDoors = numberOfDoors;
    }
}
const car = new Car("Toyota", 180, 4);
console.log(car);
//# sourceMappingURL=qsn11.js.map