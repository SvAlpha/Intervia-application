import axios from 'axios';

const api=axios.create({
    baseURL:"http://localhost:3000",
    withCredentials:true
})

export async function generateReport(formData){
    const response=await api.post('/api/interview/',formData);
    return response.data;
}

export async function getAllReports(){
  const response=await api.get('/api/interview/');
    return response.data;
}

export async function getSingleReportByID(reportId){
    const response=await api.get(`/api/interview/${reportId}`);
    return response.data;
}