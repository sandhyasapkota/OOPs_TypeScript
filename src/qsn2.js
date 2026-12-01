"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class BankAccount {
    balance;
    constructor(initialBalance) {
        this.balance = initialBalance;
    }
    deposit(amount) {
        this.balance += amount;
        console.log(`Deposited: ${amount}, New Balance: ${this.balance}`);
    }
    withdraw(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
            console.log(`Withdrew: ${amount}, New Balance: ${this.balance}`);
        }
        else {
            console.log("Insufficient balance");
        }
    }
}
const account = new BankAccount(1000);
account.deposit(500);
account.withdraw(200);
account.withdraw(1500);
//# sourceMappingURL=qsn2.js.map