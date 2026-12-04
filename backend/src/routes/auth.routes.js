import express from 'express'
import { registerUserController, loginUserController, logoutUserController ,getMeController } from '../controller/auth.controller.js';
import { authUser as authUser} from '../middleware/auth.middleware.js';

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


/**
 * @route GET api/auth/get-me
 * @description to get the details of the following user from the db
 * @access Public
 */
authRouter.get('/getme',authUser,getMeController);

export {authRouter};
