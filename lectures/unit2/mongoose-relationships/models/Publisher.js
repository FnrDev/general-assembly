const mongoose = require('mongoose')

const publisherSchema = new mongoose.Schema({
    publisherName: { type: String },
    establishYear: { type: Number }
}, { timestamps: true })

const Publisher = mongoose.model('Publisher', publisherSchema)

module.exports = Publisher