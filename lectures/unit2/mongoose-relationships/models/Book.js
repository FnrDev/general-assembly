const mongoose = require('mongoose')

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
    },
    rating: {
        type: Number,
        min: 1,
        max: 5
    },
    isBestSeller: {
        type: Boolean,
        default: false
    },
    publishYear: {
        type: Number
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Author"
    },
    publisher: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Publisher"
    }
}, { timestamps: true })

const Book = mongoose.model('Book', bookSchema)

module.exports = Book