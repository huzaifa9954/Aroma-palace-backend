import mongoose from "mongoose";

const dbCheck = async () => {
    try {
        await mongoose.connect(process.env.DB_URI);
        console.log("MongoDB Connected Successfully!");
    } catch (error) {
        console.error("MongoDB Connection Error:", error.message);
        throw error;
    }
};

export default dbCheck;
