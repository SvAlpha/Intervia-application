// to  start a server
import app from "./src/app.js";
import 'dotenv/config';
import { connectToDB } from "./src/config/database.js";
import {generateAiInterviewReport} from "./src/services/ai.service.js";
import {resume,selfDescription,jobDescription} from "./src/interviewDummyData.js"


connectToDB();
// generateAiInterviewReport({resume,selfDescription,jobDescription});
const port=3000;
app.listen(port,()=>{
    console.log("server is running on port 3000");
})

