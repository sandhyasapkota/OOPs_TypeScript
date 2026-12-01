"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Rectangle {
    length = 0;
    width = 0;
    setLength(newLength) {
        this.length = newLength;
        console.log(`Length updated to: ${this.length}`);
    }
    setWidth(newWidth) {
        this.width = newWidth;
        console.log(`Width updated to: ${this.width}`);
    }
    getLength() {
        console.log(`Length: ${this.length}`);
    }
    getWidth() {
        console.log(`Width: ${this.width}`);
    }
    calculateArea() {
        const area = this.length * this.width;
        console.log(`Area: ${area}`);
    }
}
const rectangle1 = new Rectangle();
rectangle1.setLength(7);
rectangle1.setWidth(12);
rectangle1.getLength();
rectangle1.getWidth();
rectangle1.calculateArea();
//# sourceMappingURL=qsn5.js.map