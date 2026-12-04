const mongoose=require('mongoose')
const dns = require('dns');
dns.setServers(['8.8.8.8','8.8.4.4']);
let connection=async()=>{
    try{
        
        await mongoose.connect(process.env.MONGODBURL);
        console.log("Database Connected Successfully");
    }catch(err){
        console.log("Error in Database Connection",err.message);
        process.exit(0);
    }
}

module.exports=connection;