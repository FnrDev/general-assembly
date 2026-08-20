const express = require('express')
const router = express.Router();
const checkAuth = require('../middlewares/checkAuth')

router.get('/', (req, res) => {
    res.render('homepage.ejs')
})

router.get('/omar', (req, res) => {
    res.send('zaid route')
})

router.get('/ahmed', checkAuth, (req, res) => {
    res.send('ahmed route')
})

router.get('/israa', (req, res) => {
    res.send('israa route')
})

module.exports = router;