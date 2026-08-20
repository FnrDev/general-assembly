// todo-elements
const inputTodoElement = document.querySelector('#input-todo')
const createTodoButtonElement = document.querySelector('#id-create-todo')
const allTodos = document.querySelectorAll('.todo-item')
const todoListElement = document.querySelector('#todo-list')

// math
const firstNumber = document.querySelector('#number1')
const secondNumber = document.querySelector('#number2')
const result = document.querySelector('#result')
const calcButtonElement = document.querySelector('#equals-button')

// todo events
createTodoButtonElement.addEventListener('click', addTodoItem)

// math event
calcButtonElement.addEventListener('click', calc)

for (let todoElement of allTodos) {
    todoElement.addEventListener('click', checkTodoItem)
}

function checkTodoItem(event) {
    if (event.target.style.backgroundColor === 'green') {
        event.target.style.backgroundColor = 'initial'
    } else {
        event.target.style.backgroundColor = 'green'
    }
}

function addTodoItem() {
    // the value of user input
    const value = inputTodoElement.value;
    if (!value || value === '') return;

    const newLi = document.createElement('li')
    newLi.textContent = value
    newLi.classList.add('todo-item')

    todoListElement.appendChild(newLi)
}

function calc() {
    const sumNumbers = Number(firstNumber.value) + Number(secondNumber.value)
    result.textContent = sumNumbers;
}