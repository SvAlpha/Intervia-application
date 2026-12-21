import {useContext,useEffect} from "react";
import {InterviewContext} from "../interview.context.jsx";
import { generateReport,getAllReports,getSingleReportByID } from "../services/interview.api";
import {useParams} from "react-router"

export function useInterview(){
    const context=useContext(InterviewContext);
    if(!context){
        console.log("Useinterview hook should be used inside interviewcontextprovider")
    }

    const reportId=useParams()

    const {loading, setLoading, reports, report} = context;

    async function handleGenerateReport({selfDescription,jobDescription,pdfFile}){
        setLoading(true);
        const formData = new FormData();
        formData.append("resume", pdfFile);
        formData.append("selfDescription", selfDescription);
        formData.append("jobDescription", jobDescription);
        try{
            const response = await generateReport(formData);
            return response.reportId;
        }catch(e){
            console.log(e);
            throw e;
        }finally{
            setLoading(false);
        }
    }

    async function handleGetReport(reportId) {
        setLoading(true);
        try{
            const response = await getSingleReportByID(reportId);
            return response;
        }catch(e){
            console.log(e);
            throw e;
        }finally{
            setLoading(false);
        }
    }

    async function handleGetAllReports(){
        setLoading(true);
        try{
            const response = await getAllReports();
            return response;
        }catch(e){
            console.log(e);
            throw e;
        }finally{
            setLoading(false);
        }
    }

    useEffect(()=>{
        if(reportId){
            getSingleReportByID(reportId);
        }else{
            getAllReports()
        }
    },[reportId]);

    return {loading,report,reports,handleGenerateReport,handleGetAllReports,handleGetReport};
}