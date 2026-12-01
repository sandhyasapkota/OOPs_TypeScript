class BankAccount{
    private balance: number;
    constructor(initialBalance: number){
        this.balance = initialBalance;
    }
    deposit(amount: number): void{
        this.balance += amount;
        console.log(`Deposited: ${amount}, New Balance: ${this.balance}`);
    }
    withdraw(amount: number): void{
        if(amount <= this.balance){
            this.balance -= amount;
            console.log(`Withdrew: ${amount}, New Balance: ${this.balance}`);
        } else {
            console.log("Insufficient balance");
        }
    }
}
const account = new BankAccount(1000);
account.deposit(500);
account.withdraw(200);
account.withdraw(1500);