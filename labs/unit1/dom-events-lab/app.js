/*------------------------ Cached Element References ------------------------*/
const numbersElements = document.querySelectorAll('.number')
const operatorElements = document.querySelectorAll('.operator')
const equalsElements = document.querySelector('.equals')
const display = document.querySelector('.display')

/*-------------------------------- Variables --------------------------------*/
let firstNumber = null
let secondNumber = null
let operator = null

/*-------------------------------- Constants --------------------------------*/


/*-------------------------------- Functions --------------------------------*/
function handleNumber(event) {
    // this is the first number because all variables null
    if (!firstNumber && !secondNumber && !operator) {
        firstNumber = event.target.textContent
        display.textContent = firstNumber
    } else if (firstNumber && !secondNumber && !operator) { // user add another number in firstNumber
        firstNumber = firstNumber + event.target.textContent
        display.textContent = firstNumber
    } else if (firstNumber && operator && !secondNumber) { // user typed first number and operator but still no second number
        secondNumber = event.target.textContent
        display.textContent = secondNumber
    } else if (firstNumber && operator && secondNumber) {
        secondNumber = secondNumber + event.target.textContent
        display.textContent = secondNumber
    }

    console.log(`Number 1: ${firstNumber}`)
    console.log(`Number 2: ${secondNumber}`)
    console.log(`operator: ${operator}`)
}

function handleOperator(event) {   
    // user typed operator but still didnt type second number
    if (firstNumber && !operator && !secondNumber) {
        operator = event.target.textContent
    } else if (firstNumber && operator && !secondNumber) {
        operator = event.target.textContent
    }

    display.textContent = event.target.textContent

    console.log(`Number 1: ${firstNumber}`)
    console.log(`Number 2: ${secondNumber}`)
    console.log(`operator: ${operator}`)

    // to handle C operator (clear all values)
     if (operator === 'C') {
        firstNumber = null
        secondNumber = null
        display.textContent = ''
        return
    }
}

function handleEquals(event) {
    let result = null

    // convert numbers from string to number
    firstNumber = Number(firstNumber)
    secondNumber = Number(secondNumber)

    if (operator === '+') {
        result = firstNumber + secondNumber;
    } else if (operator === '-') {
        result = firstNumber - secondNumber
    } else if (operator === '*') {
        result = firstNumber * secondNumber
    } else if (operator === '/') {
        result = firstNumber / secondNumber;
    }

    display.textContent = result
}

/*----------------------------- Event Listeners -----------------------------*/
equalsElements.addEventListener('click', handleEquals)

// register click event for numbers elements
for (let numberElement of numbersElements) {
    numberElement.addEventListener('click', handleNumber)
}

// register click events for operator elements
for (let operatorElement of operatorElements) {
    operatorElement.addEventListener('click', handleOperator)
}