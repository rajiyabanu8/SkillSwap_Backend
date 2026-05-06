const mongoose = require('mongoose');
require("dotenv").config();
const ConnectDB = async () => {
    try {
        const connect = await mongoose.connect(process.env.MONGO_URI);
        console.log("DB Connected");
    } catch (error) {
        console.error("Error connecting to DB:", error);    
    }
};

module.exports = ConnectDB;