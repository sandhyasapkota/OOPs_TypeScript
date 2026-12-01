"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Product {
    stock;
    constructor(initialStock) {
        this.stock = initialStock;
    }
    addStock(amount) {
        this.stock += amount;
        console.log(`Added: ${amount}, New Stock: ${this.stock}`);
    }
    sellStock(amount) {
        if (amount <= this.stock) {
            this.stock -= amount;
            console.log(`Sold: ${amount}, New Stock: ${this.stock}`);
        }
        else {
            console.log("Insufficient stock");
        }
    }
}
const pr = new Product(0);
pr.addStock(100);
pr.sellStock(200);
//# sourceMappingURL=qsn7.js.map