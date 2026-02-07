require("dotenv").config();
const mongoose = require('mongoose');

const connectDB = () => {
    return mongoose.connect(process.env.MONDODB_URL);
}

module.exports = connectDB;

