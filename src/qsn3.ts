class Employee{
    private name: string;
    private salary: number;
    constructor(name: string, salary: number){
        this.name = name;
        this.salary = salary;
    }
     public setSalary(newSalary: number): void{
        this.salary = newSalary;
        console.log(`Salary updated to: ${this.salary}`);
    }
    public setName(newName: string): void{
        this.name = newName;
        console.log(`Name updated to: ${this.name}`);
    }
    public getName(): void{
        console.log(`Name: ${this.name}`);
    }
    public getSalary(): void{
        console.log(`Salary: ${this.salary}`);
    }
   
}
const enp = new Employee("Alice", 50000);
enp.setSalary(60000);
enp.setName("Bob");
enp.getName();
enp.getSalary();
