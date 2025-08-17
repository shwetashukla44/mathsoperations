const display = document.querySelector('.display');
const buttons = document.querySelectorAll('button');

let currentInput = '';
let operator = null;
let firstOperand = null;

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const buttonValue = button.innerText;

        if (button.classList.contains('number') || button.classList.contains('dot')) {
            currentInput += buttonValue;
            display.value = currentInput;
        } else if (button.classList.contains('operator')) {
            if (firstOperand === null) {
                firstOperand = parseFloat(currentInput);
            } else if (operator) {
                firstOperand = calculate(firstOperand, operator, parseFloat(currentInput));
            }
            operator = buttonValue;
            currentInput = '';
            display.value = firstOperand + operator; // Show current operation
        } else if (button.classList.contains('equals')) {
            if (firstOperand !== null && operator !== null && currentInput !== '') {
                display.value = calculate(firstOperand, operator, parseFloat(currentInput));
                firstOperand = null;
                operator = null;
                currentInput = display.value; // Set result as new input
            }
        } else if (button.classList.contains('clear')) {
            currentInput = '';
            operator = null;
            firstOperand = null;
            display.value = '';
        } else if (button.classList.contains('delete')) {
            currentInput = currentInput.slice(0, -1);
            display.value = currentInput;
        }
    });
});

function calculate(num1, op, num2) {
    switch (op) {
        case '+':
            return num1 + num2;
        case '-':
            return num1 - num2;
        case '*':
            return num1 * num2;
        case '/':
            return num1 / num2;
        default:
            return 'Error';
    }
}