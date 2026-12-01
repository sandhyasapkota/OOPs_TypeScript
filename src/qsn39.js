"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Admin {
    username;
    email;
    role;
    constructor(username, email, role) {
        this.username = username;
        this.email = email;
        this.role = role;
    }
    displayDetails() {
        console.log(`Username: ${this.username}, Email: ${this.email}, Role: ${this.role}`);
    }
}
new Admin("admin01", "admin@example.com", "Administrator").displayDetails();
//# sourceMappingURL=qsn39.js.map