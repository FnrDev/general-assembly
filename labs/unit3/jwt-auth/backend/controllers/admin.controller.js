const User = require("../models/User")

async function listAllUsers(req, res) {
    const allUsers = await User.find()
    return res.json(allUsers)
}

async function toggleAdmin(req, res) {
    const user = await User.findById(req.params.userId)
    const updated = await User.findByIdAndUpdate(req.params.userId, {
        role: user.role === "admin" ? null : "admin"
    }, { new: true })

    return res.json(updated)
}

module.exports = {
    listAllUsers,
    toggleAdmin
}