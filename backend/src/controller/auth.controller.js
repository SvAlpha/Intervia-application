import { usersModel as usersModel } from "../models/user.model.js";
import {blackListTokensModel as blackListTokensModel} from "../models/blacklistTokens.model.js"
import bcrypt from 'bcrypt'
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
/**
 * @description checks if the user email is already registered or username is already taken or no if it is 
 * not present then it will just create the user in the db and return jwt token to the user in cookie
 *  @access Public
 */
async function registerUserController(req,res){
    const {username , email , password}=req.body;
    if(!username || !email || !password){
        return res.status(400).json("please provide all info (username , email , password)");
    }

    const isUserAlreadyexists= await usersModel.findOne({
        $or:[{email:email},{userName:username}]
    });
    
    if(isUserAlreadyexists){
        if(isUserAlreadyexists.userName==username){
        return res.status(400).json("username alresady exists so try with a new username");
    }else{
        return res.status(400).json("an user is already registered with this email id");
    }
    }

    const hashedPassword=await bcrypt.hash(password,10);

    // to register a user 
        const user=await usersModel.create({
        userName:username,email:email,password:hashedPassword
    });
    const token = await jwt.sign(
        {
            id:user._id,
            email:email
        },process.env.JWT_SECRET_KEY,
        {
            expiresIn:'1d'
        }
    )
    res.cookie("token",token);

    if(token){
         return res.status(201).json({message:"User Created Succesfully",
        user:{
            id : user._id,
            username:username,
            email : email
        }
    })
    }
        return res.status(500).json("internal server error");
}


/**
 * @description to login the user in the system it expects the username and password or email of the user then check if the user already a part of the system
 */
async function loginUserController(req,res){
    const {email , password}=req.body;
    if(!email||!password){
        return res.status(400).json({message:"please provide all details (email , password)"});
    }

        const user=await usersModel.findOne({email});

        if(!user){
            return res.status(400).json({message:"user not found"});
        }
        const check= await bcrypt.compare(password,user.password);

        if(!check){
            return res.status(400).json({message:"wrong password unauthenticated"});
        }

        const token =jwt.sign({
            id:user._id,
            email:email
        },process.env.JWT_SECRET_KEY,
    {
        expiresIn:"1d"
    })

    res.cookie("token",token);

    return res.status(200).json({message:"user logged in",user:{
            id : user._id,
            username:user.userName,
            email : email
        }});
}

/**
 * @description it will run when a user tries to logout so first we will just remove the cookie (token) and then add that token to blacklist
 *  @access Public
 */
async function logoutUserController(req,res){
    const token=req.cookies.token;
    if(token){
        await blackListTokensModel.create({token:token})
    }
    res.clearCookie("token");

    res.status(200).json({
    message: "logout is successful"
   });
}

/**
 * @description it will gonna return the information about a user from the db
 *  @access Public
 */
async function getMeController(req,res) {
    const id=req.user.id;
const user=await usersModel.findById(id);

if(user){
    return res.status(200).json({user:{
            id : id,
            username:user.userName,
            email : user.email
        }})
}

return res.status(401).json({message:"not able to fetch the user details from the db"})
}


export {registerUserController,loginUserController,logoutUserController,getMeController}