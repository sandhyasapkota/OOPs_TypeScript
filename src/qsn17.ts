class Animal {
  makeSound(): void {
    console.log("The animal makes a sound.");
  }
}

class Dog extends Animal {
  override makeSound(): void {
    console.log("Woof!");
  }
}

class Cat extends Animal {
  override makeSound(): void {
    console.log("Meow!");
  }
}

new Dog().makeSound();
new Cat().makeSound();
