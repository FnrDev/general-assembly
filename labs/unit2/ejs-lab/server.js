const express = require('express')
const app = express()
const resturaunts = require('./data')

app.use(express.static('public'))

app.get('/', (req, res) => {
    res.render('homepage.ejs')
})

app.get('/resturaunts', (req, res) => {
    res.render('all-resturaunts.ejs', { resturaunts })
})

app.get('/resturaunts/:id', (req, res) => {
    const foundResturants = resturaunts.find(resturaunt => resturaunt.id === Number(req.params.id))
    console.log(foundResturants)
    res.render('resturaunts-details.ejs', { resturaunt: foundResturants })
})

app.listen(3000, () => {
    console.log('App is ready!')
})