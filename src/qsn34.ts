interface EmployeeDetails {
  id: number;
  name: string;
  salary: number;
}

class Employee implements EmployeeDetails {
  constructor(
    public id: number,
    public name: string,
    public salary: number,
  ) {}
}

console.log(new Employee(1, "Jordan", 60000));
