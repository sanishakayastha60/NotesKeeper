const mongoose = require('mongoose');
// schema
const noteSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true,
        trim: true
    },
    content: {
        type: String,
        required: true
    },
    color: {
        type: String,
        default: '#ffffff'
    }
},{
    timestamps: true
});

// create model (schema + tools to actually use it for CRUD) for the schema
const Note = mongoose.model('Note',noteSchema);
module.exports = Note;