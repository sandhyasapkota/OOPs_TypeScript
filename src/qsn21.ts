class Payment {
  pay(): void {
    console.log("Payment is being processed.");
  }
}

class CashPayment extends Payment {
  override pay(): void {
    console.log("Paid with cash.");
  }
}

class CardPayment extends Payment {
  override pay(): void {
    console.log("Paid with a card.");
  }
}

class OnlinePayment extends Payment {
  override pay(): void {
    console.log("Paid online.");
  }
}

new CashPayment().pay();
new CardPayment().pay();
new OnlinePayment().pay();
