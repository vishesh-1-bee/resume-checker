import mongoose from "mongoose";

const dbconnect = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connection made successfully");
  } catch (error) {
    console.error("Internal error:", error);
  }
};

export default dbconnect;