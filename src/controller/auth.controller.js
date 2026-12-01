import { usersModel as usersModel } from "../models/user.model";
import bcrypt from 'bcrypt'


async function registerUserController(req,res){
    const {userName , email , password}=req.body;

    if(!userName || !email || !password){
        return res.status(400).json("please provide all info (username , email , password)");
    }

    const isUserAlreadyexists= await usersModel.findOne({
        $or:[{email},{userName}]
    });
    
    if(isUserAlreadyexists){
        if(response.userName==userName){
        return res.status(400).json("username alresady exists so try with a new username");
    }else{
        return res.status(400).json("an user is already registered with this email id");
    }
    }

    const hashedPassword=await bcrypt.hash(password,10);
    console.log(hashedPassword);

    // to register a user 
    try{
        const registerUser=await usersModel.insertOne({
        userName,hashedPassword
    });

    if(registerUser){
        return res.status(201).json("Account Created");
    }
    }catch(e){
        return res.status(500).json("internal server error");
    }
    

}

export {registerUserController}