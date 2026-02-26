const mongoose = require('mongoose');
const User = require("./User");

const PostSchema = new mongoose.Schema({
    title: { type: String, maxlength: 155 },
    desc: String,
    image: String,
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});

module.exports = mongoose.model('Post', PostSchema)
