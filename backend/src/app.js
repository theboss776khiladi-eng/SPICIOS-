import dotenv from "dotenv"
import express from "express";
import cors from "cors"
import postUser from "./routes/postUser.js";
import Get from "./routes/getUser.js";
import cookieParser from "cookie-parser";
dotenv.config();

export const app = express();


app.use(express.json());
 app.use(cors(//{
//     origin: process.env.FRONTLINK,
 //    credentials: true,
 //}
));
app.use(cookieParser());
app.use("/auth", postUser)
app.use("/",Get)

