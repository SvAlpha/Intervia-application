import mongoose, { mongo } from "mongoose";

const blackListTokensSchema=new mongoose.Schema({
    token:{
        type: String,
        required:[true,"please enter a valid token id"]
    }
},{timestamps :true});

const blackListTokensModel = mongoose.model('blackListTokens',blackListTokensSchema);

export {blackListTokensModel};