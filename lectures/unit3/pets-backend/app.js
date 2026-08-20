// imports
const express = require("express") //importing express package
const app = express() // creates a express application
const dotenv = require("dotenv").config() //this allows me to use my .env values in this file
const morgan = require('morgan')
const petController = require('./controllers/pets.controller.js')
const cors = require('cors')


// Middleware
app.use(cors({origin:'http://localhost:5173'}))
app.use(express.json())
app.use(morgan('dev'))



// Routes

app.get('/test',(req,res)=>{
  res.json({message: 'App Works'})
})

app.use('/pets',petController)

module.exports = app