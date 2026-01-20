const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        //didn't make it required as Google Auth users won't have password
    }
}, 
    { 
        timestamps: true 
    }
);

const userModel = mongoose.model('User', userSchema);
module.exports = userModel;