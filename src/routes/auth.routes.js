import express from 'express'
import { registerUserController as registerUserController } from '../controller/auth.controller';


const authrouter=express.Router();

/**
 * @route POST api/auth/register
 * @description register a new user
 * @access Public
 */
authrouter.post('/register',registerUserController);
export {authrouter};
