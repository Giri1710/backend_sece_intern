const express = require('express')
const morgan = require('morgan')
const connection=require('./config/db')
const cors = require('cors')
const helmet = require('helmet')
const globalerrors = require('./middlewares/globalcatches')
require('dotenv').config()
let userroute = require('./routes/userroutes')
let productroute = require('./routes/productroutes')
const limiter = require('./middlewares/ratelimit')
const app = express();
const port = process.env.PORT || 3000 

//Middleware that continuously parses incoming requests with JSON payloads and is based on body-parser.
app.use(express.json());
//Middleware that used for logging.
app.use(morgan('combined'));
//cors is a node.js package for providing a connect between the frontend and backend.
app.use(cors())
//rate limit tells or allows the number of requests that can be made from each IP address within a certain time window and with time.
app.use(limiter);
app.use(helmet())
app.use('/',productroute)
app.use('/api',userroute)
app.use(globalerrors)
 
app.get('/health',(req,res)=>{
    res.status(200).json({msg:'SERVER IS ACTIVE 🟢'});
});

app.listen(port,()=>{
    console.log(`Server is Running at ${port}`);
    connection();
})