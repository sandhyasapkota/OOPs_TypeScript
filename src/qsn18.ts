class Shape {
  calculateArea(): number {
    return 0;
  }
}

class Circle extends Shape {
  constructor(private radius: number) {
    super();
  }

  override calculateArea(): number {
    return Math.PI * this.radius ** 2;
  }
}

class Rectangle extends Shape {
  constructor(private width: number, private height: number) {
    super();
  }

  override calculateArea(): number {
    return this.width * this.height;
  }
}

console.log(new Circle(5).calculateArea());
console.log(new Rectangle(4, 6).calculateArea());
