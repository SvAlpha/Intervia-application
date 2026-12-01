// mainly used to make route and middleware and api routing and it stores a instance of a server
import express from 'express'
const app=express();
import router from './routes/auth.routes.js';

const authRouter=router
app.use(express.json());

app.use("/api/auth",authRouter);

export default app;