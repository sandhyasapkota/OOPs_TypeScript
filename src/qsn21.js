"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Payment {
    pay() {
        console.log("Payment is being processed.");
    }
}
class CashPayment extends Payment {
    pay() {
        console.log("Paid with cash.");
    }
}
class CardPayment extends Payment {
    pay() {
        console.log("Paid with a card.");
    }
}
class OnlinePayment extends Payment {
    pay() {
        console.log("Paid online.");
    }
}
new CashPayment().pay();
new CardPayment().pay();
new OnlinePayment().pay();
//# sourceMappingURL=qsn21.js.map