const express = require('express')
const morgan = require('morgan')
const connection=require('./config/db')
const product=require('./models/product.models')
const cors = require('cors')
require('dotenv').config()
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const sendemail = require('./utils/gmail')
const limiter = require('./middlewares/ratelimit')
const Users = require('./models/user.model')
const app = express();
const port = process.env.PORT || 3000 

//Middleware that continuously parses incoming requests with JSON payloads and is based on body-parser.
app.use(express.json());
//rate limit tells or allows the number of requests that can be made from each IP address within a certain time window and with time.
app.use(limiter);
//Middleware that used for logging.
app.use(morgan('combined'));
//cors is a node.js package for providing a connect between the frontend and backend.
app.use(cors())


app.get('/',(req,res)=>{
    res.status(200).json({msg:'SERVER IS ACTIVE 🟢'});
});

app.get('/productbyid',async(req,res)=>{
   try{
    let query = req.query.pid;
    let productid = await product.findById(query)
    res.status(200).json(productid);
   }catch(err){
    res.status(500).json({msg:err.message, msg:' 🟥'});
   }
});

app.get('/productbylimit',async(req,res)=>{
   try{
    let query = req.query.maxlimit;
    let productid = await product.find().limit(query)
    res.status(200).json(productid);
   }catch(err){
    res.status(500).json({msg:err.message, msg:' 🟥'});
   }
});

app.get('/products',async(req,res)=>{
   try{
    let fetchedproducts = await product.find()
    res.status(200).json(fetchedproducts);
   }catch(err){
    res.status(500).json({msg:err.message, msg:' 🟥'});
   }
});

app.post('/products',async(req,res)=>{
   try{
    await product.create(req.body);
    res.status(201).json({msg:'product inserted to database successfully 🟢'});
   }catch(err){
    res.status(500).json({msg:err.message, msg:' 🟥'});
   }
});

app.post('/bulkproducts',async(req,res)=>{
   try{
    await product.insertMany(req.body);
    res.status(201).json({msg:'product inserted to database successfully 🟢'});
   }catch(err){
    res.status(500).json({msg:err.message, msg:' 🟥'});
   }
});

app.patch('/productbyid/:pid',async(req,res)=>{
   try{
    let query = req.params.pid;
    let text=req.body;
    await product.findByIdAndUpdate(query,text)
    res.status(201).json({msg:'details updated with the product successfully'})
       }catch(err){
    res.status(500).json({msg:err.message, msg:' 🟥'});
   }
});

app.delete('/productbyid/:pid',async(req,res)=>{
   try{
    let query = req.params.pid;
    await product.findByIdAndDelete(query)
    res.status(201).json({msg:'product deleted successfully'});
   }catch(err){
    res.status(500).json({msg:err.message, msg:' 🟥'});
   }
});

app.post('/register',async(req,res)=>{
   let {userName,email,password,role}=req.body
   //v1: check whether the user provided all the required fields or not
   if(!userName || !email || !password || !role){
      return res.json({msg:'Please provide all the Missing fields 🟥'})
   }
   //v2: check whether the user already exists or not
   let userFound = await Users.findOne({userName})
   if(userFound){
      return res.json({msg:'User already exists with these detail🟥'})
   }
   //hash the password before storing it in the database
   let hashedPassword = await bcrypt.hash(password, 10)
   await Users.create({userName, email, password:hashedPassword, role})
   res.status(201).json({msg:'User registered successfully 🟢'})
   sendemail(email,userName);

})

app.post('/login',async(req,res)=>{
   const {email,password}=req.body
   //v1: check whether the user provided all the required fields or not
   if(!email || !password){
      return res.json({msg:'Please provide the Missing fields 🟥'})
   }
   //v2: check whether the user already exists or not
   let checkedmail = await Users.findOne({email})
   if(!checkedmail){
      return res.json({msg:'invalid email or password! 🟥'})
   }
   //v3: check whether the password is correct or not
   let checkedpassword = await bcrypt.compare(password, checkedmail.password)
   if(!checkedpassword){
      return res.json({msg:'invalid email or password! 🟥'})
   }
   let token = await jwt.sign({useremail:email,aud:'sece_backend'},process.env.JWTSECRET,{expiresIn:'10d'})
   res.status(200).json({msg:'Login successful 🟢',token})

})

app.listen(port,()=>{
    console.log(`Server is Running at ${port}`);
    connection();
})