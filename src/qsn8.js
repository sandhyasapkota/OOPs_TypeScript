"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// 8. Create a class Person with a private property age. Add a method setAge(age) that only accepts ages between 1 and 100 and a method getAge() to return the age.
class Person {
    age;
    setAge(age) {
        if (Number.isInteger(age) && age >= 1 && age <= 100) {
            this.age = age;
            return true;
        }
        console.log("Invalid age! Age must be between 1 and 100.");
        return false;
    }
    getAge() {
        return this.age;
    }
}
const p = new Person();
p.setAge(25);
console.log(p.getAge()); // 25
p.setAge(150); // Invalid age! Age must be between 1 and 100.
console.log(p.getAge()); // 25 (unchanged)
//# sourceMappingURL=qsn8.js.map