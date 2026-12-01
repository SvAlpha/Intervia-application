import { usersModel as usersModel } from "../models/user.model";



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
    

}

export {registerUserController}