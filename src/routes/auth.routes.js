import express from 'express'
import { registerUserController as registerUserController , loginUserController as loginUserController, logoutUserController } from '../controller/auth.controller.js';


const authRouter=express.Router();

/**
 * @route POST api/auth/register
 * @description register a new user
 * @access Public
 */
authRouter.post('/register',registerUserController);

/**
 * @route POST api/auth/login
 * @description to login a user
 * @access Public
 */
authRouter.post('/login',loginUserController);


/**
 * @route GET api/auth/logout
 * @description to logout a user
 * @access Public
 */
authRouter.get('/logout',logoutUserController)

export {authRouter};
