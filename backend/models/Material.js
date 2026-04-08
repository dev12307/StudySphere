const mongoose = require('mongoose');

const MaterialSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        enum: ['paper', 'assignment', 'imp', 'link', 'syllabus'],
        required: true,
    },
    link: {
        type: String, // Made optional to support uploaded files instead
        required: false,
    },
    fileUrl: {
        type: String,
        required: false,
    },
    subjectId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Subject',
        required: true,
    },
});

module.exports = mongoose.model('Material', MaterialSchema);
