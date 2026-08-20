console.log('functions lesson')

function greetStudent(name, course) {
    console.log('================')
    console.log(`Good morning ${name} in ${course}`)
    console.log('==============')
}

greetStudent('ahmed', 'seb13')
greetStudent('ali', 'seb13')

function addTwoNumbers(num1, num2) {
    console.log(num1 + num2)
}

addTwoNumbers(5, 4)

function generateEmail(firstName, lastName) {
   return `${firstName}.${lastName}@generalassembly.com`
}

const phoneNumber = '38266456'
const email = generateEmail('ahmed', 'abdulla')

console.log(`Welcome, your phone number is ${phoneNumber}, your email is ${email}`) 

function greetUser(name, timeOfDay) {
    return `Good ${timeOfDay}, ${name}!`
}

console.log(greetUser('Ahmed', 'morning'))

const sum = function(num1, num2) {
    return num1 + num2;
}

const multiple = num1 => `Hello ${num1}`;

