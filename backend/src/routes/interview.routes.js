import express from "express";
import {
  getAllInterviewReportController,
  interviewReportGenearteContoller,
  getSingleReportByIDController
} from "../controller/interview.controller.js";
import { authUser } from "../middleware/auth.middleware.js";
import { upload_file } from "../middleware/interview.middleware.js";

const interviewRouter = express.Router();

/**
 * @route POST /api/interview
 * @access private 
 * @description generates interview report on the basis of the user selfdescription , jobdescription and resuem
 */
interviewRouter.post('/',authUser,upload_file.single("resume"),interviewReportGenearteContoller);

/**
 * @route GET /api/interview
 * @access private 
 * @description fetches the latest interview report of the user
 */
interviewRouter.get('/',authUser,getAllInterviewReportController);
//auth user is used so that we can know that the user is logged in or not

/**
 * @route GET /api/interview/:reportId
 * @access private 
 * @description fetches the interview report of the user by reportId
 */
interviewRouter.get('/:reportId',authUser,getSingleReportByIDController);

export {interviewRouter};