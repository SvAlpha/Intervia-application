// mainly used to make route and middleware and api routing and it stores a instance of a server
import express from 'express'
import {authRouter as authRouter} from './routes/auth.routes.js';
import cookieParser from 'cookie-parser';

const app=express();

app.use(express.json());
app.use(cookieParser())


app.use("/api/auth",authRouter);

export default app;