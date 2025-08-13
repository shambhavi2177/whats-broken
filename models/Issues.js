const mongoose = require('mongoose')

const issueSchema = new mongoose.Schema({
     title: { type: String, required: true },
            description: String,
            category: String,
            status: { type: String, default: 'Open' },
            createdAt: { type: Date, default: Date.now },
            updatedAt: Date
});

module.exports= mongoose.model('Issues',issueSchema);