import mongoose from "mongoose";
import "dotenv/config"

const url =process.env.DB_URI
 const dbCheck = async ()=>{
    try {
        await mongoose.connect(url)
    } catch (error) {
        console.log("DB Error");
        
    }
}

export default dbCheck;