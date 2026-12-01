//6. Create a class PasswordManager with a private property password. Add a method checkPassword(input) that checks whether the entered password matches the stored password.
class PasswordManager{
    private password: string;
    constructor(initialPassword: string){
        this.password = initialPassword;
    }
    public setPassword(newPassword: string): void{
        this.password = newPassword;
        console.log(`Password updated to: ${this.password}`);
    }
    public checkPassword(input: string): boolean{
        if(this.password === input){
            console.log("Password is correct.");
            return true;
        }
        console.log("Password is incorrect.");
        return false;
    }
    
}
const passwordManager = new PasswordManager("mySecret123");
const inputPassword = "mySecret123";
passwordManager.checkPassword(inputPassword);
