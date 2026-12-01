"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CashPayment {
    pay(amount) {
        console.log(`Paid $${amount} in cash.`);
    }
}
class CardPayment {
    pay(amount) {
        console.log(`Paid $${amount} by card.`);
    }
}
new CashPayment().pay(50);
new CardPayment().pay(75);
//# sourceMappingURL=qsn37.js.map