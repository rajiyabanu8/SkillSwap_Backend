const mongoose = require('mongoose');
require("dotenv").config();

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        
    },
    profilePic:{
        type:String,


    },
    mobile: {
        type: String,
        required: false
    },
    location: { 
        type: String,
        required: false
    },
    designation: {
        type: String,
        required: false
    },
    experience: {
        type: String,
        required: false
    },
    skills: {
        type: [String],
        required: false
    },
    category: {
        type: String,
        required: false
    },
    skilloffered: {
        type: [String],
        required: false
    },
    skillrequired: {
        type: [String],
        required: false
    },
    swaps: {
  type: Array,
  default: [],
},
  notifications: {
    type: Array,
    default: [],
  },

}, { timestamps: true });

const User = mongoose.model('User', userSchema);
module.exports = User;