import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    title: { type: String, required: true },
    about: { type: String, required: true },
    stock: { type: Number, required: true },
    price: { type: Number, required: true },
    brand: { type: String, required: true },
    image: { id: String, url: String },
    sold: { type: Number, default: 0 },
    category: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
})

const Product = new mongoose.model("Product", productSchema)

export default Product;