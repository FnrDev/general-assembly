const Hoot = require("../models/Hoot")

async function createHoot(req, res) {
    try {
        req.body.author = req.user._id
        const hoot = await Hoot.create(req.body)
        hoot._doc.author = req.user;
        return res.status(201).json(hoot)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "internal server error" })
    }
}

async function listHoot(req, res) {
    try {
        const hoots = await Hoot.find().populate('author').sort({ createdAt: "desc" })
        return res.json(hoots)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "internal server error" })
    }
}

async function getHootById(req, res) {
    try {
        const hoot = await Hoot.findById(req.params.hootId).populate([
            'author',
            'comments.author'
        ])
        return res.json(hoot)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "internal server error" })
    }
}

async function updateHoot(req, res) {
    try {
        const hoot = await Hoot.findById(req.params.hootId)

        if (!hoot.author.equals(req.user._id)) {
            return res.status(403).json({ message: "You're not allowed to do this" })
        }

        const updated = await Hoot.findByIdAndUpdate(req.params.hootId, req.body, { new: true })
        // Append req.user to the author property:
        updated._doc.author = req.user;

        return res.json(updated)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "internal server error" })
    }
}

async function deleteHoot(req, res) {
    try {
        const hoot = await Hoot.findById(req.params.hootId)

        if (!hoot.author.equals(req.user._id)) {
            return res.status(403).json({ message: "You're not allowed to do this" })
        }

        const deleted = await Hoot.findByIdAndDelete(req.params.hootId)
        return res.sendStatus(204)
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "internal server error" })
    }
}

async function createHootComment(req, res) {
    try {
        req.body.author = req.user._id
        const hoot = await Hoot.findById(req.params.hootId)
        hoot.comments.push(req.body)
        await hoot.save()

        const newComment = hoot.comments[hoot.comments.length - 1];

        newComment._doc.author = req.user;

        res.status(201).json(newComment);
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "internal server error" })
    }
}

async function updateHootComment(req, res) {
    try {
        const hoot = await Hoot.findById(req.params.hootId)
        const comment = hoot.comments.id(req.params.commentId)

        if (comment.author.toString() !== req.user._id) {
            return res.status(403).json({ message: "Unauthorized" })
        }

        comment.text = req.body.text
        await hoot.save()

        res.json({ message: "comment updated" })
    } catch (error) {
        console.log(error)
        res.status(500).json({ err: err.message });
    }
}

async function deleteHootComment(req, res) {
    try {
        const hoot = await Hoot.findById(req.params.hootId)
        const comment = hoot.comments.id(req.params.commentId)

        if (comment.author.toString() !== req.user._id) {
            return res.status(403).json({ message: "Unauthorized" })
        }

        hoot.comments.remove({ _id: comment._id })
        const deleted = await hoot.save()

        return res.json(deleted)
    } catch (error) {
        console.log(error)
        res.status(500).json({ err: err.message });
    }
}

module.exports = {
    createHoot,
    listHoot,
    getHootById,
    updateHoot,
    deleteHoot,
    createHootComment,
    updateHootComment,
    deleteHootComment
}