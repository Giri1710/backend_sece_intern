const mongoose =require ('mongoose')
let userSchema = new mongoose.Schema({
    userName:{type:String, required:true,unique:true},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true,minlength:6},
    role:{type:String,required:true,enum:["seller","buyer","admin"],default:"buyer"}
},{timestamps:true})

let User = mongoose.model('users',userSchema)

module.exports=User