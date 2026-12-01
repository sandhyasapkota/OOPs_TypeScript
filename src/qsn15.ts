class Account {
  constructor(public accountHolder: string) {}
}

class SavingsAccount extends Account {
  constructor(accountHolder: string, public interestRate: number) {
    super(accountHolder);
  }
}

class CurrentAccount extends Account {
  constructor(accountHolder: string, public overdraftLimit: number) {
    super(accountHolder);
  }
}

console.log(new SavingsAccount("Ava", 3.5));
console.log(new CurrentAccount("Noah", 5000));
