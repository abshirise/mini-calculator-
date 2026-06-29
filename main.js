const display = document.querySelector("h2");
const buttons = document.querySelectorAll("button");

let expression = "";
if (expression === "") {
  display.textContent = "0.0";
} else {
  display.textContent = expression;
}

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    const value = buttons[i].dataset.value;

    if (value === "backspace") {
      expression = "";
    } else if (value === "clear") {
      expression = expression.slice(0, -1);
    } else if (value === "=") {
      try {
        expression = eval(expression).toString();
      } catch {
        expression = "Error";
      }
    } else {
      expression += value;
    }
    display.textContent = expression;
  });
}
