class Employee {
  constructor(public name: string, public salary: number) {}
}

class Manager extends Employee {
  constructor(name: string, salary: number, public department: string) {
    super(name, salary);
  }
}

const manager = new Manager("Jordan", 75000, "Engineering");
console.log(manager);
