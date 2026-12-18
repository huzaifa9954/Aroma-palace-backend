import express from "express"
const app = express()
import routes from './Routes/allRoute.js'
import dbCheck from './utils/db.js'
import { v2 as cloudinary } from 'cloudinary'
import cors from 'cors'




app.use(express.json())


const coreOptions = {
    origin: "http://localhost:5173",
    methods: "POST, GET, DELETE, PUT, PATCH, HEAD",
    credentials: true
}


// Cloudinary
cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET
});
app.use(cors(coreOptions))
// For Route
app.use('/v1', routes)


// DB Check
dbCheck().then(() => {
    console.log("Data Base Is Working")
})

const port = process.env.PORT || 5000;
app.listen(port, () => {
 console.log(`Server is Running on port ${port}`);
});