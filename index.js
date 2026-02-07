require('dotenv').config();
const express = require('express');
const app = express();
const connectDB = require('./db/connect');
const mongoose = require('mongoose');
const PORT = 5000;
const products_routes = require("./routes/products");




const start = async () => {



    await connectDB();

    console.log('Mongo DB Connected');


    app.listen(PORT, () => {
        try {

            console.log(`Server is running on ${PORT}`);
        }
        catch (error) {
            console.log(error);
        }
    })
}

start();





app.get('/', ((req, res) => {
    res.send('Welcome to Rest API')
})
)

//Middleware 
app.use('/api/products', products_routes)