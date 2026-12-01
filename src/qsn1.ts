class Student{
    private name: string;
    private age: number;
    constructor(name: string, age: number){
        this.name = name;
        this.age = age;
    }
    public displaydetails(): void{
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
}
const student1 = new Student("John", 20);
student1.displaydetails();
