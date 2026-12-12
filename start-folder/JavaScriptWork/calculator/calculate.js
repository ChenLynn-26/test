const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const operatorSelect = document.getElementById("operator");
const resultText = document.getElementById("result");

function calculate() {
  const val1 = num1Input.value;
  const val2 = num2Input.value;
  const operator = operatorSelect.value;

  // どちらかが未入力の場合
  if (val1 === "" || val2 === "") {
    resultText.textContent = "両方の数値を入力してください";
    return;
  }

  const num1 = Number(val1);
  const num2 = Number(val2);

  // 割り算で値2が0の場合
  if (operator === "/" && num2 === 0) {
    resultText.textContent = "0で割る事はできません。";
    return;
  }

  let answer;
  let symbol;

  switch (operator) {
    case "+":
      answer = num1 + num2;
      symbol = "+";
      break;
    case "-":
      answer = num1 - num2;
      symbol = "-";
      break;
    case "*":
      answer = num1 * num2;
      symbol = "×";
      break;
    case "/":
      answer = num1 / num2;
      symbol = "÷";
      break;
  }

  resultText.textContent = `${num1} ${symbol} ${num2} = ${answer}`;
}

// 値や演算子が変わるたびに動的に再計算
num1Input.addEventListener("input", calculate);
num2Input.addEventListener("input", calculate);
operatorSelect.addEventListener("change", calculate);