const mongoose=require('mongoose')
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