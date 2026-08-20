/*------------------------ Cached Element References ------------------------*/
const resultDisplayEl = document.querySelector('#result-display')
const rockButtonEl = document.querySelector('#rock')
const paperButtonEl = document.querySelector('#paper')
const scissorsButtonEl = document.querySelector('#scissors')

/*-------------------------------- Constants --------------------------------*/
const choices = ['rock', 'paper', 'scissors']

/*-------------------------------- Variables --------------------------------*/
let playerChoice
let computerChoice
let message

/*-------------------------------- Functions --------------------------------*/

function getPlayerChoise(event) {
    playerChoice = event.target.id
}

function getComputerChoice() {
    computerChoice = choices[Math.floor(Math.random() * 3)]
}

function compareChoice() {
    // tie 
    if (playerChoice === computerChoice) {
        message = 'Tie Game!'
    } else if (playerChoice === 'rock' && computerChoice === 'scissors') {
        message = 'You win!'
    } else if (playerChoice === 'scissors' && computerChoice === 'paper') {
        message = 'You win!'
    } else if (playerChoice === 'paper' && computerChoice === 'rock') {
        message = 'You win!'
    } else {
        message = 'You lose!'
    }
}

function displayResult() {
    resultDisplayEl.innerHTML = `${message}, You picked <b>${playerChoice}</b> and computer picked <b>${computerChoice}</b>`
}

function play(event) {
    getComputerChoice()
    getPlayerChoise(event)

    compareChoice()
    displayResult()
}

/*----------------------------- Event Listeners -----------------------------*/
rockButtonEl.addEventListener('click', play)
paperButtonEl.addEventListener('click', play)
scissorsButtonEl.addEventListener('click', play)