interface Payment {
  pay(amount: number): void;
}

class CashPayment implements Payment {
  pay(amount: number): void {
    console.log(`Paid $${amount} in cash.`);
  }
}

class CardPayment implements Payment {
  pay(amount: number): void {
    console.log(`Paid $${amount} by card.`);
  }
}

new CashPayment().pay(50);
new CardPayment().pay(75);
