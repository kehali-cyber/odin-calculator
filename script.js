
// =====================================
// 1. ARITHMETIC FUNCTIONS
// =====================================

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}


// =====================================
// 2. OPERATE FUNCTION
// =====================================

function operate(operator, numberOne, numberTwo) {
    if (operator === '+') {
        return add(numberOne, numberTwo);
    } else if (operator === '-') {
        return subtract(numberOne, numberTwo);
    } else if (operator === '*') {
        return multiply(numberOne, numberTwo);
    } else if (operator === '/') {
        return divide(numberOne, numberTwo);
    } else {
        return undefined;
    }
}


// =====================================
// 3. SELECT HTML ELEMENTS
// =====================================

const display = document.querySelector('.js-display');
const allNumbers = document.querySelectorAll('.js-numbers');
const allOperators = document.querySelectorAll('.js-operations');
const equalsbtn = document.querySelector('.js-equals');
const clearbtn = document.querySelector('.js-clear');


// =====================================
// 4. CALCULATOR STATE
// =====================================

let currentNumber = '';
let firstNumber = null;
let operator = null;
let secondNumber = null;
let justCalculated = false;


// =====================================
// 5. NUMBER BUTTONS
// =====================================

allNumbers.forEach((number) => {
    number.addEventListener('click', () => {

        // Start a new number after a calculation
        if (justCalculated) {
            currentNumber = '';
            justCalculated = false;
        }

        // Build the number
        currentNumber += number.textContent;

        // Update display
        display.textContent = currentNumber;
    });
});


// =====================================
// 6. OPERATOR BUTTONS
// =====================================

allOperators.forEach((oper) => {
    oper.addEventListener('click', (event) => {

        // CASE 1: An operation was just completed
        if (justCalculated) {
            firstNumber = Number(currentNumber);
            operator = event.target.textContent;
            currentNumber = '';
            justCalculated = false;
        }

        // CASE 2: First operator selected
        else if (firstNumber === null) {
            firstNumber = Number(currentNumber);
            operator = event.target.textContent;
            currentNumber = '';
        }

        // CASE 3: Consecutive operator clicks
        else if (currentNumber === '') {
            operator = event.target.textContent;
        }

        // CASE 4: Chained calculation
        else {
            secondNumber = Number(currentNumber);

            // Calculate using the OLD operator
            const result = operate(operator, firstNumber, secondNumber);

            // Prepare for the next operation
            firstNumber = result;
            operator = event.target.textContent;
            currentNumber = '';

            // Show intermediate result
            display.textContent = result;
        }
    });
});


// =====================================
// 7. EQUALS BUTTON
// =====================================

equalsbtn.addEventListener('click', () => {

    // Only calculate if all required values exist
    if (
        currentNumber !== '' &&
        firstNumber !== null &&
        operator !== null
    ) {
        secondNumber = Number(currentNumber);

        const result = operate(operator, firstNumber, secondNumber);

        display.textContent = result;

        // Save result for possible next operation
        currentNumber = result;

        justCalculated = true;
    }
});


// =====================================
// 8. CLEAR BUTTON
// =====================================

clearbtn.addEventListener('click', () => {

    // Reset all calculator state
    currentNumber = '';
    firstNumber = null;
    operator = null;
    secondNumber = null;
    justCalculated = false;

    // Reset display
    display.textContent = '0';
});
