const express = require('express');
const User = require('../models/User');
const bcrypt = require('bcrypt')
const router = express.Router();

router.get('/sign-up', (req, res) => {
    res.render('sign-up.ejs')
})

router.post('/sign-up', async (req, res) => {
    const { username, password, confirmPassword } = req.body
    if (password !== confirmPassword) {
        return res.send('password does not match')
    }

    const userInDB = await User.findOne({ username })
    if (userInDB) {
        return res.send('username is already taken')
    }

    const hashedPassword = bcrypt.hashSync(password, 10)

    await User.create({
        username,
        password: hashedPassword
    })

    res.redirect('/auth/login')
})

router.get('/sign-in', (req, res) => {
    res.render('sign-in.ejs')
})

router.post('/sign-in', async (req, res) => {
    const { username, password } = req.body
    const userInDB = await User.findOne({ username })

    if (!userInDB) {
        return res.send('Please signup with valid username or signup')
    }

    const passwordMatch = bcrypt.compareSync(password, userInDB.password)
    if (!passwordMatch) {
        return res.send('Invalid username or password')
    }

    req.session.user = {
        _id: userInDB._id,
        username,
    }
})

router.get('/sign-out', (req, res) => {
    req.session.destroy()
    res.redirect('/auth/sign-in')
})

module.exports = router;