"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Payment {
}
class CashPayment extends Payment {
    processPayment(amount) {
        console.log(`Processed cash payment of $${amount}.`);
    }
}
class CardPayment extends Payment {
    processPayment(amount) {
        console.log(`Processed card payment of $${amount}.`);
    }
}
new CashPayment().processPayment(50);
new CardPayment().processPayment(75);
//# sourceMappingURL=qsn29.js.map