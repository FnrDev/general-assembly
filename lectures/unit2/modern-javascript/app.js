const myStudents = ['Ali', 'Sayed Abbas', 'Ahmed']

const myMappedArray = myStudents.map((student) => {
    return student + ' is Taking SEB Course'
})

console.log(myMappedArray)

const isUserLoggedIn = 1

const something = isUserLoggedIn && 'welcome'