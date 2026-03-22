const operand1 = prompt("Enter the first number:");
const operator = prompt("Enter the operator (+, -, *, /):");
const operand2 = prompt("Enter the second number:");

if(operand1 === null || operator === null || operand2 === null) {
  console.log("Input cancelled. Please provide valid inputs.");
  throw new Error("Input cancelled");
}

const num1 = typeof operand1 === "string" ? parseFloat(operand1) : operand1;
const num2 = typeof operand2 === "string" ? parseFloat(operand2) : operand2;

switch (operator) {
  case "+":
    console.log(`${num1} + ${num2} = ${num1 + num2}`);
    break;
  case "-":
    console.log(`${num1} - ${num2} = ${num1 - num2}`);
    break;
  case "*":
    console.log(`${num1} * ${num2} = ${num1 * num2}`);
    break;
  case "/":
    if (num2 !== 0) {
      console.log(`${num1} / ${num2} = ${num1 / num2}`);
    } else {
      console.log("Error: Division by zero is not allowed.");
    }
    break;
  default:
    console.log("Invalid operator. Please use +, -, *, or /.");
}