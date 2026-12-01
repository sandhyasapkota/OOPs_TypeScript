class Person {
  constructor(public name: string, public age: number) {}
}

class Student extends Person {
  constructor(name: string, age: number, public studentId: string) {
    super(name, age);
  }
}

const student = new Student("Ava", 20, "S1001");
console.log(student);
