const express = require("express") //importing express package
const app = express() // creates a express application
const dotenv = require("dotenv").config() //this allows me to use my .env values in this file
const mongoose = require("mongoose")
const Fruit = require('./models/Fruit.js')
const methodOverride = require('method-override')
const morgan = require('morgan')

async function conntectToDB(){ //connection to the database
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Connected to Database")
    }
    catch(error){
        console.log("Error Occured",error)
    }
}


conntectToDB() // connect to database

// Middleware
app.use(express.static('public')); //all static files are in the public folder
app.use(express.urlencoded({ extended: false })); // this will allow us to see the data being sent in the POST or PUT
app.use(methodOverride('_method'))
app.use(morgan('dev'))


// Routes go here
app.get('/', (req, res) => {
    res.render('homepage.ejs')
})

app.get('/fruits/new', (req, res) => {
    res.render('fruit-create.ejs')
})

app.post('/fruits', async (req, res) => {
    try {
        req.body.isReadyToEat = Boolean(req.body.isReadyToEat)
        console.log(req.body)
        const created = await Fruit.create(req.body)
        res.redirect(`/fruits/${created._id}`)
    } catch (error) {
        console.log('Failed to create fruite')
    }
})

app.get('/fruits', async (req, res) => {
    const allFruits = await Fruit.find();
    res.render('all-fruits.ejs', { fruits: allFruits })
})

app.get('/fruits/:id', async (req, res) => {
    const fruit = await Fruit.findById(req.params.id)
    res.render('fruit-details.ejs', { fruit })
})

app.delete('/fruits/:id/delete', async (req, res) => {
    const deleted = await Fruit.findByIdAndDelete(req.params.id)
    res.redirect('/fruits')
})

app.get('/fruits/:id/edit', async (req, res) => {
    const fruit = await Fruit.findById(req.params.id)
    res.render('edit-fruit.ejs', { fruit })
})

app.put('/fruits/:id/edit', async (req, res) => {
    req.body.isReadyToEat = Boolean(req.body.isReadyToEat)
    const updated = await Fruit.findByIdAndUpdate(req.params.id, req.body)
    res.redirect('/fruits')
})

app.listen(3000, () => {
    console.log('App is Running')
}) // listen on port 3000
