const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;
        const func = button.dataset.func;

        if (button.classList.contains("clear")) {
            display.value = "";
        }

        else if (button.classList.contains("delete")) {
            display.value = display.value.slice(0, -1);
        }

        else if (button.classList.contains("equal")) {
            calculate();
        }

        else if (value) {
            display.value += value;
        }

        else if (func) {
            applyFunction(func);
        }
    });
});

function calculate() {
    try {
        display.value = Function('"use strict"; return (' + display.value + ')')();
    } catch {
        display.value = "Erro";
    }
}

function applyFunction(func) {
    let value = parseFloat(display.value);

    if (isNaN(value) && func !== "pi" && func !== "e") return;

    switch (func) {
        case "sqrt":
            display.value = Math.sqrt(value);
            break;
        case "pow":
            display.value += "**";
            break;
        case "log":
            display.value = Math.log10(value);
            break;
        case "ln":
            display.value = Math.log(value);
            break;
        case "sin":
            display.value = Math.sin(value);
            break;
        case "cos":
            display.value = Math.cos(value);
            break;
        case "tan":
            display.value = Math.tan(value);
            break;
        case "pi":
            display.value += Math.PI;
            break;
        case "e":
            display.value += Math.E;
            break;
    }
}