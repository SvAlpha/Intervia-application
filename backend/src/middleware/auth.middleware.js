import jwt from 'jsonwebtoken'
import { blackListTokensModel } from '../models/blacklistTokens.model.js';

async function authUser(req,res,next){
    const token=req.cookies.token;
    
    if(!token){
        return res.status(401).json({message:"token is not provided"});
    }

    const isTokenBlacklisted=await blackListTokensModel.findOne({token});
    if(isTokenBlacklisted){
        return res.status(401).json({
            message:"Invalid Token"
        })
    };

    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET_KEY);
        req.user=decoded;
        next()
    }catch{
        return res.status(401).json({message:"token is not valid"});
    }
}

export {authUser}