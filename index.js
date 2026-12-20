import express from "express";
import "dotenv/config";

import routes from "./Routes/allRoute.js";
import dbCheck from "./utils/db.js";
import { v2 as cloudinary } from "cloudinary";
import cors from "cors";

const app = express();

app.use(express.json());

// CORS Configuration
const coreOptions = {
    origin: [
        "http://localhost:5173",
        process.env.FRONTEND_URL
    ].filter(Boolean),
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "HEAD"],
    credentials: true
};

app.use(cors(coreOptions));

// Cloudinary Configuration
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET
});

// Routes
app.use("/v1", routes);

// Start Server After Database Connection
const startServer = async () => {
    try {
        await dbCheck();

        console.log("Database Connected Successfully!");

        const port = process.env.PORT || 5000;

        app.listen(port, () => {
            console.log(`Server is Running on port ${port}`);
        });

    } catch (error) {
        console.error("Server Startup Failed:", error.message);
        process.exit(1);
    }
};

startServer();
