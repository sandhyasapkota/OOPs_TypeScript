"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Employee {
    name;
    salary;
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }
    setSalary(newSalary) {
        this.salary = newSalary;
        console.log(`Salary updated to: ${this.salary}`);
    }
    setName(newName) {
        this.name = newName;
        console.log(`Name updated to: ${this.name}`);
    }
    getName() {
        console.log(`Name: ${this.name}`);
    }
    getSalary() {
        console.log(`Salary: ${this.salary}`);
    }
}
const enp = new Employee("Alice", 50000);
enp.setSalary(60000);
enp.setName("Bob");
enp.getName();
enp.getSalary();
//# sourceMappingURL=qsn3.js.map