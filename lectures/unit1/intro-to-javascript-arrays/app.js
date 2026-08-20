console.log('Intro to javascript arrays')

const myStudents = ['Ahmed', 'Malak', 'Sarah']

console.log(myStudents)

// acess values in array
console.log(myStudents[2])

console.log(myStudents.length)


// pop(): removes last element from the array
myStudents.pop()

console.log(myStudents)

// push(): push element to end of the array
myStudents.push('Zainab')

console.log(myStudents)

// shift(): remove the first element in array
myStudents.shift()
console.log(myStudents)

// unshift(): add element to first element in array
myStudents.unshift('Ahmed')
console.log(myStudents)

// create an array called technologies that contain: HTML, CSS, JavaScript
// add python to the end of array
// add node to beggening of the array
const technologies = ['HTML', 'CSS', 'JavaScript']
technologies.push('Python')
technologies.unshift('Node')

// splice(): add or remove from the middle
myStudents.splice(1, 2)
console.log(myStudents)

myStudents.push('ali')
myStudents.push('sayed')
myStudents.push('sayed abbas')
console.log(myStudents)

// add 0 to deleteCount if you dont want to delete
myStudents.splice(1, 2, 'Shikha')
console.log(myStudents)

myStudents[2] = 'Abdulla'
console.log(myStudents)

console.log(myStudents[myStudents.length - 1])


console.log('================')
// loop through an array
for (let i = 0; i < myStudents.length; i++) {
    console.log(myStudents[i])
}

console.log('---------------------------')
// for of
for (let student of myStudents) {
    console.log(student)
}

console.log('-------------------------')
// indexOf: check if item in array and returns the index of element, if not found returns -1
console.log(myStudents.indexOf('Ahmed'))

myStudents.forEach(function (student) {
    console.log('Loop Preform')
})

// Exercise 2:
// 1. Loop through your technology array
// 2. Console.log() each value normally
// 3. BONUS: Try it in another way
// 4. BONUS BONUS: Try it the third way
for (let i = 0; i < technologies.length; i++) {
    console.log(technologies[i])
}

console.log('--------------------------')

for (let technologie of technologies) {
    console.log(technologie)
}

console.log('--------------------------')

technologies.forEach(function (technologie) {
    console.log(technologie)
})

// slice(): make a copy of array also the end is not included same like splice()
const copyOfSlice = myStudents.slice(0, 2)
console.log(copyOfSlice)

// join() and split():
const word = 'Welcome to SEB everyone'
const convertArray = word.split(' ')
console.log(convertArray)

console.log(convertArray.join('-'))

console.log(Number('5'))
console.log(String(5))

console.log(Boolean('false'))