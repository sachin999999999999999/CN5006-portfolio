import { useState } from "react";
import "./Calculator.css";

const buttons = ["7", "8", "9", "/", "4", "5", "6", "*", "1", "2", "3", "-", "C", "0", "=", "+"];

export default function Calculator() {
  const [first, setFirst] = useState("");
  const [operator, setOperator] = useState("");
  const [second, setSecond] = useState("");
  const [result, setResult] = useState("");

  const handleClear = () => {
    setFirst("");
    setOperator("");
    setSecond("");
    setResult("");
  };

  const handleDigit = (digit) => {
    if (result !== "") {
      handleClear();
      setFirst(digit);
    } else if (operator === "") {
      setFirst(first === "0" ? digit : first + digit);
    } else {
      setSecond(second === "0" ? digit : second + digit);
    }
  };

  const handleOperator = (op) => {
    if (first !== "" && second === "") {
      setOperator(op);
    }
  };

  const handleEquals = () => {
    if (first === "" || operator === "" || second === "") return;

    const a = Number(first);
    const b = Number(second);

    if (operator === "+") setResult(String(a + b));
    if (operator === "-") setResult(String(a - b));
    if (operator === "*") setResult(String(a * b));
    if (operator === "/") setResult(b === 0 ? "Cannot divide by zero" : String(a / b));
  };

  const handleClick = (button) => {
    if (button === "C") handleClear();
    else if (button === "=") handleEquals();
    else if ("+-*/".includes(button)) handleOperator(button);
    else handleDigit(button);
  };

  return (
    <div className="calculator">
      <h2>Calculator</h2>
      <div className="screen">
        <div className="sum">{first} {operator} {second}</div>
        <div className="result">{result === "" ? "0" : result}</div>
      </div>
      <div className="keys">
        {buttons.map((button) => (
          <button key={button} onClick={() => handleClick(button)}>{button}</button>
        ))}
      </div>
    </div>
  );
}