import jwt from "jsonwebtoken";

export const verifyuser = async (req, res, next) => {
    const token = req.cookies.token

    if (!token) {
        return res.status(400).json({
            msg: "token not found"
        })
    }
    //verify token 
    try {

        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user=decoded;
        next()
    } catch (error) {
        return res.status(400).json({
            msg: "invalid token"
        })
    }



}