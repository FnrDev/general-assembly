const express = require('express')
const app = express()

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/views/homepage.html')
})

app.get('/about', (req, res) => {
    res.sendFile(__dirname + '/views/about.html')
})

app.listen(3000, () => console.log('App is running')) // keep app running on port 3000