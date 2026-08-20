const myEmail = 'zaid123@gmail.com'
const validator = require('validator')
const colors = require('colors')

const validEmail = validator.isEmail(myEmail)
if (validEmail) {
    console.log(colors.green('Email is valid'))
} else {
    console.log(colors.red('Email is not valid'))
}