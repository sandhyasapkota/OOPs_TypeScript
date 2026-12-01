"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Laptop {
    brand;
    model;
    constructor(brand, model) {
        this.brand = brand;
        this.model = model;
    }
    turnOn() {
        console.log(`${this.brand} ${this.model} laptop turned on.`);
    }
}
class Mobile {
    brand;
    model;
    constructor(brand, model) {
        this.brand = brand;
        this.model = model;
    }
    turnOn() {
        console.log(`${this.brand} ${this.model} mobile turned on.`);
    }
}
new Laptop("Lenovo", "ThinkPad").turnOn();
new Mobile("Samsung", "Galaxy").turnOn();
//# sourceMappingURL=qsn40.js.map