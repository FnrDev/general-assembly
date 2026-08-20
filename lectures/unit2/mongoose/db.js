require('dotenv').config()
const mongoose = require('mongoose')

// connect to our database
async function connectToDatabase() {
    await mongoose.connect(process.env.DATABASE_URL)
    console.log('Connected Successfully!')
}

connectToDatabase()

// define what data should look like
const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        unique: true,
        required: true,
        minLength: 4,
        maxLength: 100,
        trim: true
    },
    price: {
        type: Number
    },
    author: {
        type: String
    },
    releaseYear: {
        type: Number
    },
    isBestSeller: {
        type: Boolean
    }
})

// model
const Book = mongoose.model('Book', bookSchema)

async function createBook() {
    const createdBook = await Book.create({
        title: 'Ahmed book',
        price: 200,
        author: 'ahmed',
        releaseYear: 2026,
        isBestSeller: true
    })
}

// createBook()

async function getAllBooks() {
    const allBooks = await Book.find({ isBestSeller: false })
    console.log(allBooks)
}

// getAllBooks()

async function getBookById() {
    const foundBook = await Book.findById('6a4cb0821c3a50d99fa62805')
    console.log(foundBook)
}

// getBookById()

async function updateBook() {
    const updated = await Book.findByIdAndUpdate('6a4cb0821c3a50d99fa62805', { price: 50 }, { returnDocument: 'after' })
    console.log(updated)
}

async function deleteBook() {
    const deleted = await Book.findByIdAndDelete('6a4cb0821c3a50d99fa62805')
    console.log(deleted)
}

// updateBook()
// deleteBook()