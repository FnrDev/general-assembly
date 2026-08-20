const express = require('express')
const router = express.Router()
const Author = require('../models/Authors')

router.get('/new', async (req, res) => {
    res.render('authors/create-author.ejs')
})

router.post('/', async (req, res) => {
    try {
        await Author.create({ firstName: req.body.firstName, lastName: req.body.lastName })
        res.redirect('/authors')
    } catch (error) {
        console.log(error)
    }
})

module.exports = router;