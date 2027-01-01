const buttonsEl = document.querySelectorAll("button");

const inputFieldEl = document.getElementById("result");

for (let i = 0; i < buttonsEl.length; i++) {
  buttonsEl[i].addEventListener("click", () => {
    const buttonValue = buttonsEl[i].textContent;
    if (buttonValue === "Clear") {
      clearResult();
    }
    else if (buttonValue === "Back") {
      backResult();
    } 
    else if (buttonValue === "=") {
      calculateResult();
    } 
    else {
      appendValue(buttonValue);
    }
  });
}

function clearResult() {
  inputFieldEl.value = "";
}


let previousExpression = "";

function calculateResult() {
  previousExpression = inputFieldEl.value;
  inputFieldEl.value = eval(inputFieldEl.value);
}

function backResult() {
  if (previousExpression !== "") {
    inputFieldEl.value = previousExpression;
    previousExpression = "";
  } else {
    inputFieldEl.value = inputFieldEl.value.slice(0, -1);
  }
}


function appendValue(buttonValue) {
  inputFieldEl.value += buttonValue;
  //   inputFieldEl.value = inputFieldEl.value + buttonValue;
}
