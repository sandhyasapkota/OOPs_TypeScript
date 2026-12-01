class Vehicle {
  move(): void {
    console.log("The vehicle moves.");
  }
}

class Car extends Vehicle {
  override move(): void {
    console.log("The car drives on the road.");
  }
}

class Bike extends Vehicle {
  override move(): void {
    console.log("The bike rides on the road.");
  }
}

class Airplane extends Vehicle {
  override move(): void {
    console.log("The airplane flies through the air.");
  }
}

new Car().move();
new Bike().move();
new Airplane().move();
