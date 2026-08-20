// imports
const express = require("express") //importing express package
const app = express() // creates a express application

app.use(express.static('public')) // serve all static files from public folder

app.get('/zaid', (req, res) => {
    res.sendFile(__dirname + '/views/zaid-facts.html')
})

app.listen(3000, () => {
    console.log('App is Running')
}) // listen on port 3000
