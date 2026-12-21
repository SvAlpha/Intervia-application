import { PDFParse } from "pdf-parse"
import {generateAiInterviewReport} from '../services/ai.service.js'
import {interviewReportModel} from '../models/inteviewReport.model.js'


async function interviewReportGenearteContoller(req,res){
    if (!req.file) {
        return res.status(400).json({ message: "Resume file is required" });
    }

    try {
        const { selfDescription, jobDescription } = req.body;
        if (!selfDescription?.trim() || !jobDescription?.trim()) {
            return res.status(400).json({
                message: "Self description and job description are required",
            });
        }

        const parser = new PDFParse({ data: req.file.buffer });
        let resumeContent;
        try {
            resumeContent = await parser.getText();
        } finally {
            await parser.destroy();
        }

        const generatedReport = await generateAiInterviewReport({
            resume: resumeContent.text,
            jobDescription,
            selfDescription,
        });
        const savedReport = await interviewReportModel.create({
            resume: resumeContent.text,
            selfDescription,
            jobDescription,
            ...generatedReport,
            user: req.user.id,
        });

        return res.status(201).json({
            message: "Interview report generated successfully",
            reportId: savedReport._id,
            report:generatedReport
        });
    } catch (error) {
        console.error("Unable to generate interview report:", error);
        return res.status(500).json({
            message: "Unable to generate the interview report.",
        });
    }
}

async function getAllInterviewReportController(req,res){
    try{
        const report = await interviewReportModel
            .find({ user: req.user.id })
            .sort({ createdAt: -1 })
            .select("title matchScore technicalQuestions behaviouralQuestions skillGap preparationPlan createdAt");

        if (!report) {
            return res.status(404).json({ message: "No interview report was found." });
        }
        return res.status(200).json({ message: "Report fetched successfully", report });
    } catch (error) {
        console.error("Unable to fetch interview report:", error);
        return res.status(500).json({ message: "Unable to load the interview report." });
    }
}

async function getSingleReportByIDController(req,res){
  const reportId=req.params.reportId;
    try{
        const report = await interviewReportModel
            .findOne({_id: reportId, user: req.user.id})
            .select("-user -__v -resume -jobDescription -selfDescription");
        if (!report) {
            return res.status(404).json({message:"Interview report was not found."});
        }
        return res.status(200).json({message:"Report fetched successfully",report});
      }catch(e){
        console.error("Unable to fetch interview report:", e);
        if (e.name === "CastError") {
            return res.status(404).json({message:"Interview report was not found."});
        }
        return res.status(500).json({message:"Unable to load the interview report."});
      }}
      
export {interviewReportGenearteContoller,getAllInterviewReportController,getSingleReportByIDController};