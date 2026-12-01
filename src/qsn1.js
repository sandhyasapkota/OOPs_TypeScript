"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    displaydetails() {
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
}
const student1 = new Student("John", 20);
student1.displaydetails();
//# sourceMappingURL=qsn1.js.map