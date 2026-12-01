interface User {
  username: string;
  email: string;
  displayDetails(): void;
}

class Admin implements User {
  constructor(
    public username: string,
    public email: string,
    public role: string,
  ) {}

  displayDetails(): void {
    console.log(`Username: ${this.username}, Email: ${this.email}, Role: ${this.role}`);
  }
}

new Admin("admin01", "admin@example.com", "Administrator").displayDetails();
