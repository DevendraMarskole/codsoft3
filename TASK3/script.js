let expression = "";

const display = document.getElementById("display");
const history = document.getElementById("history");


// Update display
function updateDisplay() {

    if (expression === "") {
        display.innerText = "0";
    } else {
        display.innerText = expression
            .replace(/\*/g, "×")
            .replace(/\//g, "÷");
    }
}


// Add value
function appendValue(value) {

    if (expression === "Error") {
        expression = "";
    }

    expression += value;

    updateDisplay();
}


// Clear everything
function clearAll() {

    expression = "";

    history.innerText = "";

    updateDisplay();
}


// Delete last character
function deleteLast() {

    expression = expression.slice(0, -1);

    updateDisplay();
}


// Calculate
function calculate() {

    if (expression === "") {
        return;
    }

    try {

        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!isFinite(result)) {
            throw new Error();
        }

        history.innerText =
            expression.replace(/\*/g, "×").replace(/\//g, "÷") + " =";

        expression = Number(result.toFixed(10)).toString();

        updateDisplay();

    } catch {

        expression = "Error";

        history.innerText = "";

        updateDisplay();
    }
}


// Percentage
function percentage() {

    try {

        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        expression = (result / 100).toString();

        updateDisplay();

    } catch {

        expression = "Error";

        updateDisplay();
    }
}


// Square
function square() {

    try {

        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        expression = (result * result).toString();

        history.innerText = "Square";

        updateDisplay();

    } catch {

        expression = "Error";

        updateDisplay();
    }
}


// Square root
function squareRoot() {

    try {

        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (result < 0) {
            throw new Error();
        }

        expression = Math.sqrt(result).toString();

        history.innerText = "√" + result;

        updateDisplay();

    } catch {

        expression = "Error";

        updateDisplay();
    }
}


// Theme
function toggleTheme() {

    document.body.classList.toggle("light");

    const button = document.querySelector(".theme-btn");

    if (document.body.classList.contains("light")) {

        button.innerText = "☾";

    } else {

        button.innerText = "☀";

    }
}


// Keyboard support
document.addEventListener("keydown", function(event) {

    const key = event.key;


    // Numbers
    if ((key >= "0" && key <= "9") || key === ".") {

        appendValue(key);

    }


    // Operators
    else if (
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/"
    ) {

        appendValue(key);

    }


    // Brackets
    else if (key === "(" || key === ")") {

        appendValue(key);

    }


    // Enter
    else if (key === "Enter" || key === "=") {

        calculate();

    }


    // Backspace
    else if (key === "Backspace") {

        deleteLast();

    }


    // Escape
    else if (key === "Escape") {

        clearAll();

    }

});