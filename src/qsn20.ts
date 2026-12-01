class Employee {
  calculateSalary(): number {
    return 0;
  }
}

class FullTimeEmployee extends Employee {
  constructor(private monthlySalary: number) {
    super();
  }

  override calculateSalary(): number {
    return this.monthlySalary;
  }
}

class PartTimeEmployee extends Employee {
  constructor(private hoursWorked: number, private hourlyRate: number) {
    super();
  }

  override calculateSalary(): number {
    return this.hoursWorked * this.hourlyRate;
  }
}

console.log(new FullTimeEmployee(5000).calculateSalary());
console.log(new PartTimeEmployee(80, 25).calculateSalary());
