class Shape {
  display(): void {
    console.log("Displaying a shape.");
  }
}

class Circle extends Shape {}
class Square extends Shape {}

new Circle().display();
new Square().display();
