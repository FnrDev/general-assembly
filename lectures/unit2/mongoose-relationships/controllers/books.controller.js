const express = require('express')
const router = express.Router()
const Author = require('../models/Authors')
const Book = require('../models/Book')

router.get('/', async (req, res) => {
    const allBooks = await Book.find().populate('author')
    console.log(allBooks)
    res.render('books/all-books.ejs', { books: allBooks })
})

router.get('/new', async (req, res) => {
    const authors = await Author.find()
    res.render('books/create-book.ejs', { authors })
})


router.post('/books', async (req, res) => {
    console.log(req.body)
    req.body.isBestSeller = Boolean(req.body.isBestSeller)

    await Book.create(req.body)
    res.redirect('/books/new')
})

module.exports = router