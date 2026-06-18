//we will blacklist the token so no one vcan access it 
//we have to use redis but now just by monhgoose

import mongoose from "mongoose";
import { string } from "zod";

const balckListToken = new mongoose.Schema({
    token: {
        type: String,
        required: true
    }

},
    {
        timestamps: true
    })

    const tokenBlacklistModel= mongoose.model("blackListToken",balckListToken)
    export default tokenBlacklistModel