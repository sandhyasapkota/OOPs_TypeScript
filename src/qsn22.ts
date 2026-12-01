class Notification {
  send(): void {
    console.log("Sending a notification.");
  }
}

class EmailNotification extends Notification {
  override send(): void {
    console.log("Sending an email notification.");
  }
}

class SMSNotification extends Notification {
  override send(): void {
    console.log("Sending an SMS notification.");
  }
}

new EmailNotification().send();
new SMSNotification().send();
