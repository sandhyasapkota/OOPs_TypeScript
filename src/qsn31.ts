abstract class Account {
  constructor(protected principal: number) {}

  abstract calculateInterest(): number;
}

class SavingsAccount extends Account {
  calculateInterest(): number {
    return this.principal * 0.04;
  }
}

class FixedDepositAccount extends Account {
  calculateInterest(): number {
    return this.principal * 0.06;
  }
}

console.log(new SavingsAccount(10000).calculateInterest());
console.log(new FixedDepositAccount(10000).calculateInterest());
