const myPrices = [10.2, 15.5, 3]
// Exercise 1: Take the myPrices Array and create a new array of the prices is Saudi Riyal (times 10)
const pricesInSar = myPrices.map(price => price * 10)
console.log(pricesInSar)

const shoppingCart = [
    {
        name: "Laptop",
        price: 1200,
        shipsToBahrain: true
    },
    {
        name: "Smartphone",
        price: 800,
        shipsToBahrain: false
    },
    {
        name: "Headphones",
        price: 150,
        shipsToBahrain: true
    },
    {
        name: "Smartwatch",
        price: 300,
        shipsToBahrain: true
    }
];

const shoppingCartInRiyals = shoppingCart.map((item) => {
    return item.price * 10
})

console.log(shoppingCartInRiyals)

const productRatings = [5, 4.5, 5, 2, 1, 3, 2.5]

// filter()
const topRatingProduct = productRatings.filter((rating) => rating >= 4)
console.log(topRatingProduct)

// exercise 2: given the shopping array cart return a new array called shipsToBahrain of all the items that ship to bahrain
const shipBahrain = shoppingCart.filter((item) => item.shipsToBahrain)
console.log(shipBahrain)

// find(): Same as filter, returns the first item that matches the condition
const students = [
    {
        studentName: 'Ahmad',
        id: 57234
    },
    {
        studentName: 'Ammar',
        id: 2876
    },
    {
        studentName: 'Mohammad',
        id: 8795
    }
]

const ahmedObject = students.find(student => student.id === 57234)
console.log(ahmedObject)

const containUnshipItem = shoppingCart.some((item) => !item.shipsToBahrain)

if (containUnshipItem) {
    console.log('some items cannot be shipped to bahrain')
}

const myArr = ['x', 'g', 'a', 'c', 'h', 'b', 'l']
const newNums = [5, 3, 10, 40, 45]

// sort()
myArr.sort()
console.log(myArr)

newNums.sort((a, b) => {
    return a - b
})
console.log(newNums)