// to  start a server
import app from "./src/app.js";
import 'dotenv/config';
import { connectToDB } from "./src/config/database.js";

connectToDB();

const port=3000;
app.listen(port,()=>{
    console.log("server is running on port 3000");
})

