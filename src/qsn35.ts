interface Vehicle {
  brand: string;
  speed: number;
  start(): void;
}

class Car implements Vehicle {
  constructor(public brand: string, public speed: number) {}

  start(): void {
    console.log(`${this.brand} car started.`);
  }
}

const car = new Car("Toyota", 180);
car.start();
