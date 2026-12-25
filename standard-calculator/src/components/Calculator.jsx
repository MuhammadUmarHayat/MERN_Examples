
import { useCallback, useEffect, useState } from "react";

const buttons = [
  { label: "AC", type: "utility" },
  { label: "⌫", type: "utility" },
  { label: "%", type: "utility" },
  { label: "÷", type: "operator" },

  { label: "7", type: "number" },
  { label: "8", type: "number" },
  { label: "9", type: "number" },
  { label: "×", type: "operator" },

  { label: "4", type: "number" },
  { label: "5", type: "number" },
  { label: "6", type: "number" },
  { label: "−", type: "operator" },

  { label: "1", type: "number" },
  { label: "2", type: "number" },
  { label: "3", type: "number" },
  { label: "+", type: "operator" },

  { label: "±", type: "utility" },
  { label: "0", type: "number" },
  { label: ".", type: "number" },
  { label: "=", type: "equal" },
];

function calculate(a, b, operator) {
  switch (operator) {
    case "+":
      return a + b;
    case "−":
      return a - b;
    case "×":
      return a * b;
    case "÷":
      return b === 0 ? "Error" : a / b;
    default:
      return b;
  }
}

function formatResult(value) {
  if (!Number.isFinite(value)) return "Error";

  return String(Number.parseFloat(value.toPrecision(12)));
}

export default function Calculator() {
  const [display, setDisplay] = useState("0");
  const [previous, setPrevious] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [expression, setExpression] = useState("");

  const clear = () => {
    setDisplay("0");
    setPrevious(null);
    setOperator(null);
    setWaitingForOperand(false);
    setExpression("");
  };

  const inputNumber = (number) => {
    if (display === "Error") clear();

    if (waitingForOperand) {
      setDisplay(number === "." ? "0." : number);
      setWaitingForOperand(false);
      return;
    }

    if (number === "." && display.includes(".")) return;

    setDisplay((current) => {
      if (current === "0" && number !== ".") return number;
      if (current === "-0" && number !== ".") return "-" + number;
      return current + number;
    });
  };

  const chooseOperator = (nextOperator) => {
    if (display === "Error") return;

    const inputValue = Number(display);

    if (operator && !waitingForOperand) {
      const result = calculate(previous, inputValue, operator);

      if (result === "Error") {
        setDisplay("Error");
        setPrevious(null);
        setOperator(null);
        setWaitingForOperand(true);
        return;
      }

      const formatted = formatResult(result);
      setDisplay(formatted);
      setPrevious(Number(formatted));
    } else {
      setPrevious(inputValue);
    }

    setOperator(nextOperator);
    setWaitingForOperand(true);
    setExpression(`${display} ${nextOperator}`);
  };

  const performCalculation = () => {
    if (!operator || previous === null || display === "Error") return;

    const secondValue = Number(display);
    const result = calculate(previous, secondValue, operator);

    setExpression(`${previous} ${operator} ${secondValue} =`);

    if (result === "Error") {
      setDisplay("Error");
    } else {
      setDisplay(formatResult(result));
    }

    setPrevious(null);
    setOperator(null);
    setWaitingForOperand(true);
  };

  const handleAction = (action) => {
    if (/^\d$/.test(action) || action === ".") {
      inputNumber(action);
      return;
    }

    switch (action) {
      case "AC":
        clear();
        break;

      case "⌫":
        if (display === "Error" || waitingForOperand) {
          setDisplay("0");
          setWaitingForOperand(false);
        } else {
          setDisplay((current) =>
            current.length > 1 ? current.slice(0, -1) : "0"
          );
        }
        break;

      case "%":
        if (display !== "Error") {
          setDisplay(formatResult(Number(display) / 100));
          setWaitingForOperand(true);
        }
        break;

      case "±":
        if (display !== "Error" && Number(display) !== 0) {
          setDisplay((current) =>
            current.startsWith("-") ? current.slice(1) : "-" + current
          );
        }
        break;

      case "+":
      case "−":
      case "×":
      case "÷":
        chooseOperator(action);
        break;

      case "=":
        performCalculation();
        break;

      default:
        break;
    }
  };

  const handleKeyboard = useCallback((event) => {
    const key = event.key;

    if (/^\d$/.test(key) || key === ".") {
      handleAction(key);
    } else if (key === "+") {
      handleAction("+");
    } else if (key === "-") {
      handleAction("−");
    } else if (key === "*") {
      handleAction("×");
    } else if (key === "/") {
      event.preventDefault();
      handleAction("÷");
    } else if (key === "Enter" || key === "=") {
      event.preventDefault();
      handleAction("=");
    } else if (key === "Backspace") {
      handleAction("⌫");
    } else if (key === "Escape") {
      handleAction("AC");
    } else if (key === "%") {
      handleAction("%");
    }
  }, [display, previous, operator, waitingForOperand]);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyboard);

    return () => {
      window.removeEventListener("keydown", handleKeyboard);
    };
  }, [handleKeyboard]);

  return (
    <div className="calculator">
      <div className="calculator-header">
        <div>
          <h2>Calculator</h2>
          <p>Standard Calculator</p>
        </div>
        <span className="calculator-icon">⌗</span>
      </div>

      <div className="display">
        <div className="expression">
          {expression || "Standard"}
        </div>

        <div className="display-value" aria-live="polite">
          {display}
        </div>
      </div>

      <div className="calculator-buttons">
        {buttons.map((button) => (
          <button
            key={button.label}
            className={`calc-button ${button.type} ${
              operator === button.label ? "active" : ""
            }`}
            onClick={() => handleAction(button.label)}
            aria-label={
              button.label === "⌫"
                ? "Backspace"
                : button.label === "±"
                  ? "Toggle sign"
                  : button.label
            }
          >
            {button.label}
          </button>
        ))}
      </div>

      <div className="calculator-footer">
        <span>React Standard Calculator</span>
        <span>Keyboard Enabled</span>
      </div>
    </div>
  );
}
