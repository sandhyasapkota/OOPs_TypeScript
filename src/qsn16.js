"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Food {
    name;
    price;
    constructor(name, price) {
        this.name = name;
        this.price = price;
    }
}
class Pizza extends Food {
    size;
    constructor(name, price, size) {
        super(name, price);
        this.size = size;
    }
}
const pizza = new Pizza("Margherita", 12.99, "Large");
console.log(pizza);
//# sourceMappingURL=qsn16.js.map