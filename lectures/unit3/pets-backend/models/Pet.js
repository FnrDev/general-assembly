const {Schema, model} = require('mongoose')


const petSchema = new Schema({
    name:{
        type: String,
        required: true
    },
    age:{
        type:Number,
        required: true,
        min: 0
    },
    breed:{
        type: String
    }
}, {timestamps: true})


const Pet = model('Pet',petSchema)

module.exports = Pet