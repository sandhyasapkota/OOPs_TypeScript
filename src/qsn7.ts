class Product{
    private stock: number;
    constructor(initialStock: number){
        this.stock = initialStock;
    }
    addStock(amount: number): void{
        this.stock += amount;
        console.log(`Added: ${amount}, New Stock: ${this.stock}`);
    }
    sellStock(amount: number): void{
        if(amount <= this.stock){
            this.stock -= amount;
            console.log(`Sold: ${amount}, New Stock: ${this.stock}`);
        } else {
            console.log("Insufficient stock");
        }
    }
}
const pr = new Product(0);
pr.addStock(100);
pr.sellStock(200);