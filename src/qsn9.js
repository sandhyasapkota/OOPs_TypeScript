"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    name;
    constructor(name) {
        this.name = name;
    }
    eat() {
        console.log(`${this.name} is eating.`);
    }
}
class Dog extends Animal {
    constructor(name) {
        super(name); // call the parent constructor
    }
    bark() {
        console.log(`${this.name} says: Woof! Woof!`);
    }
}
// Usage
const animal = new Animal("Generic Animal");
animal.eat(); // Generic Animal is eating.
const dog = new Dog("Buddy");
dog.eat(); // Buddy is eating.  (inherited from Animal)
dog.bark(); // Buddy says: Woof! Woof!  (defined in Dog)
// animal.bark(); // Compile error: 'bark' does not exist on type 'Animal'
//# sourceMappingURL=qsn9.js.map