import mongoose from "mongoose";

const addressSchema = new mongoose.Schema({
    address:{type:String,required:true},
    phone:{type:Number,required:true},
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }
})

const Address = new mongoose.model("Location",addressSchema)

export default Address;