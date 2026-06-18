import express from "express";
import dotenv from "dotenv"
import dbconnect from "./src/config/database.js";
import authRoute from "./src/routes/authroutes.js";
import cookieParser from "cookie-parser";

dotenv.config()
await dbconnect()
const app = express()
app.use(express.json())
app.use(cookieParser());

app.use("/api/auth", authRoute)
app.listen(5000,()=>{
    console.log("server is running on the port 5000");
    
})