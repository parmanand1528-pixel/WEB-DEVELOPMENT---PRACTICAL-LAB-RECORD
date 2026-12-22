const firstInput = document.getElementById("firstNumber");
const secondInput = document.getElementById("secondNumber");
const result = document.getElementById("result");

document.querySelectorAll("button[data-operation]").forEach((button) => {
  button.addEventListener("click", () => {
    const a = Number(firstInput.value);
    const b = Number(secondInput.value);

    if (firstInput.value.trim() === "" || secondInput.value.trim() === "") {
      result.textContent = "Please enter both numbers.";
      return;
    }

    let answer;
    switch (button.dataset.operation) {
      case "add": answer = a + b; break;
      case "subtract": answer = a - b; break;
      case "multiply": answer = a * b; break;
      case "divide":
        if (b === 0) {
          result.textContent = "Cannot divide by zero.";
          return;
        }
        answer = a / b;
        break;
    }
    result.textContent = `Result: ${answer}`;
  });
});
