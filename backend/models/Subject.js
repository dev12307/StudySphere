const mongoose = require('mongoose');

const SubjectSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
    },
    course: {
        type: String,
        required: true,
    },
    thumbnail: {
        type: String,
        required: false,
    },
    thumbnailSize: {
        type: Number,
        default: 180,
    },
    banner: {
        type: String,
        required: false,
    },
});

module.exports = mongoose.model('Subject', SubjectSchema);
