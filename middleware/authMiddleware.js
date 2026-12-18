import jwt from "jsonwebtoken";
import Usermodel from "../models/user.js"; 

const userAuthmiddleware = async (req, res, next) => {
    try {
        const token = req.header("authorization");

        if (!token) {
            return res.status(401).json({
                msg: "Token not provided. Unauthorized access",
            });
        }

        const jwtToken = token.replace("Bearer", "").trim();

        console.log("Token value is:", jwtToken);

        const isVerified = jwt.verify(jwtToken, process.env.SKEY);

        const userData = await Usermodel.findOne({
            email: isVerified.email,
        }).select("-password");

        if (!userData) {
            return res.status(404).json({
                msg: "User not found",
            });
        }

        // Attach data to request FIRST
        req.user = userData;
        req.token = jwtToken;
        req.userid = userData._id;

        console.log(req.user);

        // THEN call next()
        next();
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            msg: "Internal server error",
        });
    }
};

export default userAuthmiddleware;