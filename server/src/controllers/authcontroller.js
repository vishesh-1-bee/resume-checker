import userModel from "../module/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import tokenBlacklistModel from "../module/balcklistmodel.js";
export const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                msg: "usernaem , passowrd or email is missing"
            })
        }
        const userexist = await userModel.findOne({
            email: email
        })

        if (userexist) {
            return res.status(400).json({
                msg: "user already exist"
            })
        }

        //create a new user in the db
        const hashPassword = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            username,
            email,
            password: hashPassword,
        })
        const token = jwt.sign({
            id: user._id,
            username: user.username
        },
            process.env.JWT_SECRET)
        // set tokem in the cookies

        res.cookie("token", token)

        res.status(201).json({
            msg: "user rgister successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        })


    } catch (error) {
        console.log("internal server error", error);

    }
};



export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await userModel.findOne({ email });

        if (!user) {
            return res.status(400).json({
                msg: "Invalid email or password",
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(400).json({
                msg: "Invalid email or password",
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                username: user.username,
            },
            process.env.JWT_SECRET
        );

        res.cookie("token", token);

        return res.status(200).json({
            msg: "User login successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
            },
        });
    } catch (error) {
        console.log("Internal server error", error);

        return res.status(500).json({
            msg: "Internal server error",
        });
    }
};



export const logout = async (req, res) => {
    try {
        const token = req.cookies.token
        if (token) {
            await tokenBlacklistModel.create({ token })
                ;

            res.clearCookie("token");

            return res.status(200).json({
                msg: "Logged out successfully",
            });
        }


    } catch (error) {
        console.log("internal server error", error);

    }
}

export const getdata = async (req, res) => {
    //get the data from the token and extract the data of the usr from the db
    try {

        const data = await userModel.findById(req.user.id);

        if (!data) {
            return res.status(404).json({
                msg: "User not found",
            });
        }
        return res.status(200).json({
            msg: "user data fetched sucessfully",
            data: {
                id: data._id,
                username: data.username,
                email: data.email,
            }
        });
    } catch (error) {
        console.log("Internal server error", error);

        return res.status(500).json({
            msg: "Internal server error",
        });
    }

}


