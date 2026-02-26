const mongoose = require('mongoose');

const User = new mongoose.Schema({
    name: String(155),
    email: String(155, unique = true),
    password: String(255),
});

module.exports = mongoose.model('User', User)