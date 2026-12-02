let Users = require('../models/user.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const sendemail = require('../utils/gmail')

let signup =async(req,res)=>{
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

}

let signin = async(req,res)=>{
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
   let token = await jwt.sign({useremail:email,userrole:checkedmail.role,aud:'sece_backend'},process.env.JWTSECRET,{expiresIn:'10d'})
   res.status(200).json({msg:'Login successful 🟢',token})
}

module.exports = {signup,signin}