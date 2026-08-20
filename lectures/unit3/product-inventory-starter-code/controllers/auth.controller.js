const User = require('../models/User')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

async function signUp(req, res) {
    try {
        const { username, password } = req.body
        if (!username || !password) {
            return res.status(400).json({ message: "username and password is required" })
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "password length must more then 6 characters" })
        }

        const hashedPassword = await bcrypt.hash(password, 12)
        const createdUser = await User.create({
            username,
            hashedPassword
        })

        const { _id, createdAt, updatedAt } = createdUser

        res.status(201).json({ _id, createdAt, updatedAt, username: createdUser.username })
    } catch (error) {
        console.log(error)
    }
}

async function signIn(req, res) {
    const { username, password } = req.body

    if (!username || !password) {
        return res.status(400).json({ message: "username and password is required" })
    }

    const foundUser = await User.findOne({ username })
    if (!foundUser) {
        return res.status(401).json({ message: "Unauthorized" })
    }

    const passwordMatch = await bcrypt.compare(password, foundUser.hashedPassword)
    if (!passwordMatch) {
        return res.status(401).json({ message: "invalid username or password" })
    }

    const accessToken = jwt.sign(
        { _id: foundUser._id, username: foundUser.username },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
    )

    return res.json({
        accessToken,
        user: { _id: foundUser._id, username: foundUser.username }
    })
}

async function verifyUser(req, res) {
    res.status(200).json({ user: req.user })
}

module.exports = {
    signIn,
    signUp,
    verifyUser
}