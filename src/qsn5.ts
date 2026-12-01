class Rectangle {
    private length: number=0;
    private width: number=0;
    
    public setLength(newLength: number): void {
        this.length = newLength;
        console.log(`Length updated to: ${this.length}`);
    }
    public setWidth(newWidth: number): void {
        this.width = newWidth;
        console.log(`Width updated to: ${this.width}`);
    }
    public getLength(): void {
        console.log(`Length: ${this.length}`);
    }
    public getWidth(): void {
        console.log(`Width: ${this.width}`);
    }
    public calculateArea(): void {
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