import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import cors from 'cors';
import { connectDB } from './src/config/db.js';
import authRouter from './src/routes/auth.routes.js';
import userRouter from './src/routes/user.routes.js';
import cookieParser from 'cookie-parser';
const app = express();
app.use(express.json());

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
}));

app.use(cookieParser());

//routes
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);



const PORT = process.env.PORT;

const server = async()=>{
    await connectDB();
    app.listen(PORT, ()=>{
        console.log(`Server is running on port ${PORT}`);
    });
}

server();

