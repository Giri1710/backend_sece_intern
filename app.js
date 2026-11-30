const express = require('express');
const products = require('./products');
const cors = require('cors');
const logger = require('morgan');
const mongoose = require('mongoose');

const app = express();
const port = 3000;

//mongoose connection
async function connection(){
    await mongoose.connect('mongodb://localhost:27017/SECEDB');
    await productmodel.create({
       title:"iphone 17",
       price:90000,
       image:"http:iphone.jpeg"
});
     await productmodel.insertMany([{
       title:"iphone 17 pro",
       price:150000,
       image:"http:iphone.jpeg"
},{
       title:"iphone 16",
       price:60000,
       image:"http:iphone.jpeg"

},{
      title:"iphone 16 pro",
       price:80000,
       image:"http:iphone.jpeg"
}]);

}

//create a schema 
let productschema = new mongoose.Schema({
    title: {type: String, required: true},
    price: {type: Number, required: true},
    image: {type: String, required: true}
});

//create a model
let productmodel = mongoose.model('products', productschema);


// Middleware
app.use(logger('dev'));
app.use(express.json());

app.use(cors({
    origin: 'http://localhost:5173'
}));

// Home route
app.get('/', (req, res) => {
    res.send('WELCOME TO THE SERVER!');
});

// Products route
app.get('/products', (req, res) => {
    res.json(products);
});

// Start server
app.listen(port, async () => {
    console.log(`Example app listening on port ${port}`);

    await connection();
    console.log("db is connected");

    let b = await productmodel.deleteOne({ title: "iphone 16" });
    console.log(b);
});