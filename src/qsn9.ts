class Animal {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  eat(): void {
    console.log(`${this.name} is eating.`);
  }
}

class Dog extends Animal {
  constructor(name: string) {
    super(name); // call the parent constructor
  }

  bark(): void {
    console.log(`${this.name} says: Woof! Woof!`);
  }
}

// Usage
const animal = new Animal("Generic Animal");
animal.eat();   // Generic Animal is eating.

const dog = new Dog("Buddy");
dog.eat();      // Buddy is eating.  (inherited from Animal)
dog.bark();     // Buddy says: Woof! Woof!  (defined in Dog)

// animal.bark(); // Compile error: 'bark' does not exist on type 'Animal'