import mongoose from "mongoose";

const userSchema=new mongoose.Schema({
 userName:{
    type : String,
    required : true,
    unique:[true,"username is already taken"]
 },
 
 email:{
    type: String,
    required:true,
    unique:[true,"this email has already been registered"]
 },
 password:{
    type:String,
    required:true
 }
})

const usersModel=mongoose.model('users',userSchema);

export {usersModel}