// let age = 18

// if (age >= 18) {
//     console.log('You are allowed to drive')
// } else if (age < 18) {
//     console.log('You are NOT allowed to drive')
// } else {
//     console.log('Error: age provided not valid')
// }

let color = 'green';

if (color === 'green') {
    console.log('Go')
} else if (color === 'yellow') {
    console.log('Slow')
} else if (color === 'red') {
    console.log('Stop')
} else {
    console.log('Whatever')
}

console.log('----------------------------')

for (let i = 8; i < 11; i++) {
    console.log(i)
}

console.log('----------------------------')
for (let i = 1; i <= 28; i++) {
    if (i > 15) {
        console.log(i)
    }
}

console.log('----------------------------')
const personAge = 22;
if (personAge >= 18) {
    console.log('Adult')
} else {
    console.log('Person is minor')
}