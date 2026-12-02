let product = require('../models/product.models')

//Read operations
let getproductbyid = async(req,res)=>{
   try{
    let query = req.query.pid;
    let productid = await product.findById(query)
    res.status(200).json(productid);
   }catch(err){
    res.status(500).json({msg:err.message, msg:' 🟥'});
   }
}

let getproductsbylimit = async(req,res)=>{
   try{
    let query = req.query.maxlimit;
    let productid = await product.find().limit(query)
    res.status(200).json(productid);
   }catch(err){
    res.status(500).json({msg:err.message, msg:' 🟥'});
   }
}

let getallproducts = async(req,res)=>{
   try{
    let fetchedproducts = await product.find()
    res.status(200).json(fetchedproducts);
   }catch(err){
    res.status(500).json({msg:err.message, msg:' 🟥'});
   }
}

//create operations
let createproduct = async(req,res)=>{
   try{
    await product.create(req.body);
    res.status(201).json({msg:'product inserted to database successfully 🟢'});
   }catch(err){
    res.status(500).json({msg:err.message, msg:' 🟥'});
   }
}

let bulkcreateproducts = async(req,res)=>{
   try{
    await product.insertMany(req.body);
    res.status(201).json({msg:'product inserted to database successfully 🟢'});
   }catch(err){
    res.status(500).json({msg:err.message, msg:' 🟥'});
   }
}

//Update operations
let updateproductbyid = async(req,res)=>{
   try{
    let query = req.params.pid;
    let text=req.body;
    await product.findByIdAndUpdate(query,text)
    res.status(201).json({msg:'details updated with the product successfully'})
       }catch(err){
    res.status(500).json({msg:err.message, msg:' 🟥'});
   }
}

let deleteproductbyid = async(req,res)=>{
   try{
    let query = req.params.pid;
    await product.findByIdAndDelete(query)
    res.status(201).json({msg:'product deleted successfully'});
   }catch(err){
    res.status(500).json({msg:err.message, msg:' 🟥'});
   }
}

module.exports = {getproductbyid,getproductsbylimit,getallproducts,createproduct,bulkcreateproducts,updateproductbyid,deleteproductbyid}