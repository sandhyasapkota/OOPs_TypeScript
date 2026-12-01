"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Employee {
    calculateSalary() {
        return 0;
    }
}
class FullTimeEmployee extends Employee {
    monthlySalary;
    constructor(monthlySalary) {
        super();
        this.monthlySalary = monthlySalary;
    }
    calculateSalary() {
        return this.monthlySalary;
    }
}
class PartTimeEmployee extends Employee {
    hoursWorked;
    hourlyRate;
    constructor(hoursWorked, hourlyRate) {
        super();
        this.hoursWorked = hoursWorked;
        this.hourlyRate = hourlyRate;
    }
    calculateSalary() {
        return this.hoursWorked * this.hourlyRate;
    }
}
console.log(new FullTimeEmployee(5000).calculateSalary());
console.log(new PartTimeEmployee(80, 25).calculateSalary());
//# sourceMappingURL=qsn20.js.map