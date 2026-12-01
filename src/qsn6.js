"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//6. Create a class PasswordManager with a private property password. Add a method checkPassword(input) that checks whether the entered password matches the stored password.
class PasswordManager {
    password;
    constructor(initialPassword) {
        this.password = initialPassword;
    }
    setPassword(newPassword) {
        this.password = newPassword;
        console.log(`Password updated to: ${this.password}`);
    }
    checkPassword(input) {
        if (this.password === input) {
            console.log("Password is correct.");
            return true;
        }
        console.log("Password is incorrect.");
        return false;
    }
}
const passwordManager = new PasswordManager("mySecret123");
const inputPassword = "mySecret123";
passwordManager.checkPassword(inputPassword);
//# sourceMappingURL=qsn6.js.map