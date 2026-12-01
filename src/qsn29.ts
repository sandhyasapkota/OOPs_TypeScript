abstract class Payment {
  abstract processPayment(amount: number): void;
}

class CashPayment extends Payment {
  processPayment(amount: number): void {
    console.log(`Processed cash payment of $${amount}.`);
  }
}

class CardPayment extends Payment {
  processPayment(amount: number): void {
    console.log(`Processed card payment of $${amount}.`);
  }
}

new CashPayment().processPayment(50);
new CardPayment().processPayment(75);
