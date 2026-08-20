const Entry = require("../models/Entry")

async function createEntry(req, res) {
    const {
        title,
        entryBody,
        isPublic
    } = req.body
    console.log(req.user)
    console.log(req.body)

    const created = await Entry.create({
        title,
        entryBody,
        isPublic,
        owner: req.user._id
    })

    return res.status(201).json(created)
}

async function getPublicEntry(req, res) {
    const entries = await Entry.find({ isPublic: true })
    return res.json(entries)
}

async function myEntries(req, res) {
    const entries = await Entry.find({ owner: req.user._id })
    return res.json(entries)
}

async function deleteEntry(req, res) {
    const entry = await Entry.findById(req.params.id)
    if (!entry) {
        return res.status(404).json({ message: "entry not found" })
    }

    if (entry.owner !== req.user._id) {
        return res.status(403).json({ message: "You are not the owner of this entry" })
    }

    await Entry.findByIdAndDelete(req.params.id)

    return res.json({ message: "entry deleted" })
}

async function updateEntry(req, res) {
    const {
        title,
        entryBody,
        isPublic
    } = req.body
    const entry = await Entry.findById(req.params.id)
    if (!entry) {
        return res.status(404).json({ message: "entry not found" })
    }

    if (entry.owner !== req.user._id) {
        return res.status(403).json({ message: "You are not the owner of this entry" })
    }

    const updated = await Entry.findByIdAndUpdate(req.params.id, {
        title,
        entryBody,
        isPublic
    }, { new: true })

    return res.json(updated)
}

module.exports = {
    createEntry,
    getPublicEntry,
    myEntries,
    deleteEntry,
    updateEntry
}