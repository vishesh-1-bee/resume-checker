import { Router } from "express";
import { register, login, logout, getdata } from "../controllers/authcontroller.js";
import { verifyuser } from "../middlewares/getme.js";
const authRoute = Router()

authRoute.post("/register", register);
authRoute.post("/login", login);
authRoute.get("/logout", logout);
authRoute.get("/get-me", verifyuser, getdata);
export default authRoute