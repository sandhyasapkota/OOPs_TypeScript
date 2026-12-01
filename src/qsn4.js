"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Mobile {
    price = 0;
    setPrice(newPrice) {
        this.price = newPrice;
        console.log(`Price updated to: ${this.price}`);
    }
    getPrice() {
        console.log(`Price: ${this.price}`);
    }
}
const mobile1 = new Mobile();
mobile1.setPrice(600);
mobile1.getPrice();
//# sourceMappingURL=qsn4.js.map