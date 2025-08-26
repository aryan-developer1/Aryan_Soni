class Calculator {
    constructor(a, b, operation) {
      this.a = a;
      this.b = b;
      this.operation = operation;
    }
  
    calculate() {
      switch (this.operation) {
        case "add":
          return this.a + this.b;
        case "sub":
          return this.a - this.b;
        case "mul":
          return this.a * this.b;
        case "div":
          if (this.b === 0) {
            return "Error: Division by zero";
          }
          return this.a / this.b;
        default:
          return "Invalid operation";
      }
    }
  }
  
  let calc1 = new Calculator(10, 5, "add");
  console.log("Result:", calc1.calculate());
  
  let calc2 = new Calculator(10, 5, "sub");
  console.log("Result:", calc2.calculate());
  
  let calc3 = new Calculator(10, 5, "mul");
  console.log("Result:", calc3.calculate());
  
  let calc4 = new Calculator(10, 5, "div");
  console.log("Result:", calc4.calculate());
  