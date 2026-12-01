"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
}
class Dog extends Animal {
    makeSound() {
        console.log("Woof!");
    }
}
class Cat extends Animal {
    makeSound() {
        console.log("Meow!");
    }
}
new Dog().makeSound();
new Cat().makeSound();
//# sourceMappingURL=qsn26.js.map