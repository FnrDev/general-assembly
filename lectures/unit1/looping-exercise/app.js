const myNumbers = [1,5,16,35,600,2,34,800]

// Exercise 1:
// loop through all of the numbers and console.log the numbers that are greater than 500
for (let num of myNumbers) {
    if (num > 500) {
        console.log(num)
    }
}

myNumbers.forEach(function (num, index) {
    if (num > 500) {
        console.log(`${index}. ${num}`)
    }
})

myNumbers.forEach((num, index) => {
    if (num > 500) {
        console.log(`${index}. ${num}`)
    }
})

const myStudents = ['Ahmad','Sadeq','Fatema','Zahraa']

// Exercise 2:
// Use a for loop to print the following string I am [studentName] and I am number [index]
// Do the same but with forEach(). use Arrow function
for (let i; i < myStudents.length; i++) {
    console.log(`I am ${student} and I am number ${i}`)
}

myStudents.forEach((student, index) => console.log(`I am ${student} and I am number ${index + 1}`))