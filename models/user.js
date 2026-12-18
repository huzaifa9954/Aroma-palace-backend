import mongoose from "mongoose";
import jwt from "jsonwebtoken"

const userSchema = new mongoose.Schema({
    name: {
        type: String, required: true
    },
    address: {
        type: String, required: true
    },
    phone: {
        type: String, required: true
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },
    email: {
        type: String, required: true
    },
    password: {
        type: String, required: true
    },
}, {
    timestamps: true
})

userSchema.methods.createToken = async function () {
    return jwt.sign({
        userId: this._id.toString(),
        address: this.address,
        email: this.email,
        role: this.role
       
    },
        process.env.SKEY, {
        expiresIn: "30d"
    }
    )
}

const Usermodel = new mongoose.model("User", userSchema)

export default Usermodel