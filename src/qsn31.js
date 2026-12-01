"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    principal;
    constructor(principal) {
        this.principal = principal;
    }
}
class SavingsAccount extends Account {
    calculateInterest() {
        return this.principal * 0.04;
    }
}
class FixedDepositAccount extends Account {
    calculateInterest() {
        return this.principal * 0.06;
    }
}
console.log(new SavingsAccount(10000).calculateInterest());
console.log(new FixedDepositAccount(10000).calculateInterest());
//# sourceMappingURL=qsn31.js.map