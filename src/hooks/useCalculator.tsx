import { useEffect, useRef, useState } from "react";

enum Operator {
  add = "+",
  subtract = "-",
  multiply = "x",
  divide = "÷",
}

export const useCalculator = () => {
  const [formula, setFormula] = useState("0");

  const [number, setNumber] = useState("0");
  const [prevNumber, setPrevNumber] = useState("0");

  const lastOperacition = useRef<Operator | undefined>(undefined);

  useEffect(() => {
    if (lastOperacition.current) {
      const firstFormulapart = formula.split(" ").at(0);
      setFormula(`${firstFormulapart} ${lastOperacition.current} ${number}`);
    } else {
      setFormula(number);
    }
  }, [number]);

  useEffect(() => {
    const subResult = calculateSubResult();
    setPrevNumber(`${subResult}`);
  }, [number]);

  const clean = () => {
    setNumber("0");
    setPrevNumber("0");
    setFormula("0");

    lastOperacition.current = undefined;
  };

  const toggleSing = () => {
    if (number.includes("-")) {
      return setNumber(number.replace("-", ""));
    }
    setNumber("-" + number);
  };

  const deleteLast = () => {
    let currentSign = "";
    let temporalNumber = number;

    if (number.includes("-")) {
      currentSign = "-";
      temporalNumber = number.substring(1);
    }

    if (temporalNumber.length > 1) {
      return setNumber(currentSign + temporalNumber.slice(0, -1));
    }
    setNumber("0");
  };

  const setLastNumber = () => {
    //calculate result
    calculatorResult();
    if (number.endsWith(".")) {
      setPrevNumber(number.slice(0, -1));
    }
    setPrevNumber(number);
    setNumber("0");
  };

  const divideOperation = () => {
    setLastNumber();
    lastOperacition.current = Operator.divide;
  };

  const subtractOperation = () => {
    setLastNumber();
    lastOperacition.current = Operator.subtract;
  };

  const multiplyOperation = () => {
    setLastNumber();
    lastOperacition.current = Operator.multiply;
  };

  const addOperation = () => {
    setLastNumber();
    lastOperacition.current = Operator.add;
  };

  const calculateSubResult = () => {
    const [firstValue, operation, secondValue] = formula.split(" ");
    const num1 = Number(firstValue);
    const num2 = Number(secondValue);

    if (isNaN(num2)) return num1;

    switch (operation) {
      case Operator.add:
        return num1 + num2;
      case Operator.subtract:
        return num1 - num2;
      case Operator.multiply:
        return num1 * num2;
      case Operator.divide:
        return num1 / num2;
      default:
        throw new Error(`Operation ${operation} not implemented`);
    }
  };

  const calculatorResult = () => {
    const result = calculateSubResult();
    setFormula(`${result}`);

    lastOperacition.current = undefined;
    setPrevNumber("0");
  };

  const buildNumber = (numberString: string) => {
    // verificar punto decimal
    if (number.includes(".") && numberString === ".") return;

    if (number.startsWith("0") || number.startsWith("-0")) {
      if (numberString === ".") {
        return setNumber(number + numberString);
      }
      if (numberString === "0" && number.includes(".")) {
        return setNumber(number + numberString);
      }
      if (numberString !== "0" && !number.includes(".")) {
        return setNumber(numberString);
      }
      if (numberString === "0" && !number.includes(".")) {
        return;
      }
      return setNumber(number + numberString);
    } else {
      // el número ya no empieza en 0: simplemente sigue agregando dígitos
      setNumber(number + numberString);
    }
  };

  return {
    //Props
    formula,
    number,
    prevNumber,
    //Methods
    buildNumber,
    clean,
    toggleSing,
    deleteLast,

    divideOperation,
    subtractOperation,
    multiplyOperation,
    addOperation,
    calculateSubResult,
    calculatorResult,
  };
};
