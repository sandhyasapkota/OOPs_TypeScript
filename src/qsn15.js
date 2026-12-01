"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    accountHolder;
    constructor(accountHolder) {
        this.accountHolder = accountHolder;
    }
}
class SavingsAccount extends Account {
    interestRate;
    constructor(accountHolder, interestRate) {
        super(accountHolder);
        this.interestRate = interestRate;
    }
}
class CurrentAccount extends Account {
    overdraftLimit;
    constructor(accountHolder, overdraftLimit) {
        super(accountHolder);
        this.overdraftLimit = overdraftLimit;
    }
}
console.log(new SavingsAccount("Ava", 3.5));
console.log(new CurrentAccount("Noah", 5000));
//# sourceMappingURL=qsn15.js.map