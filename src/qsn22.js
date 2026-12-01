"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Notification {
    send() {
        console.log("Sending a notification.");
    }
}
class EmailNotification extends Notification {
    send() {
        console.log("Sending an email notification.");
    }
}
class SMSNotification extends Notification {
    send() {
        console.log("Sending an SMS notification.");
    }
}
new EmailNotification().send();
new SMSNotification().send();
//# sourceMappingURL=qsn22.js.map