class Mobile{
    private price: number=0;
    
    setPrice(newPrice: number): void{
        this.price = newPrice;
        console.log(`Price updated to: ${this.price}`);
    }
    getPrice(): void{
        console.log(`Price: ${this.price}`);
    }
}
const mobile1 = new Mobile();
mobile1.setPrice(600);
mobile1.getPrice();