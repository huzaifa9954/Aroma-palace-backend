import Product from "../models/product.js";
import BG from "../utils/bufferGenerator.js";
import { v2 as cloudinary } from "cloudinary";

// +++++++++++++++
// =========================
// CREATE PRODUCT
// =========================
export const createProduct = async (req, res) => {
    try {
        // Admin check
        if (req.user.role !== "admin") {
            return res.status(400).json({
                success: false,
                message: "You are not admin"
            });
        }

        const {
            title,
            about,
            category,
            price,
            stock,
            brand
        } = req.body;

        // Check image
        const file = req.file;

        if (!file) {
            return res.status(400).json({
                success: false,
                message: "Product image is required"
            });
        }

        // Upload image to Cloudinary
        const fileBuffer = BG(file);

        const result = await cloudinary.uploader.upload(
            fileBuffer.content
        );

        // Create product
        const product = await Product.create({
            title,
            about,
            category,
            price,
            stock,
            brand,
            image: {
                id: result.public_id,
                url: result.secure_url
            }
        });

        return res.status(201).json({
            success: true,
            message: "Product created successfully",
            product
        });

    } catch (error) {
        console.log("Create Product Error:", error);

        return res.status(500).json({
            success: false,
            message: "Create Product Internal Error",
            error: error.message
        });
    }
};


// =========================
// GET ALL PRODUCTS
// =========================
export const getAllProduct = async (req, res) => {
    try {
        const {
            search,
            category,
            sortByPrice,
            brand
        } = req.query;

        let query = {};

        // Search by title
        if (search) {
            query.title = {
                $regex: search,
                $options: "i"
            };
        }

        // Category filter
        if (category) {
            query.category = category;
        }

        // Brand filter
        if (brand) {
            query.brand = {
                $regex: brand,
                $options: "i"
            };
        }

        // Sorting
        let sort = {
            createdAt: -1
        };

        if (sortByPrice === "low to high") {
            sort = {
                price: 1
            };
        }

        if (sortByPrice === "high to low") {
            sort = {
                price: -1
            };
        }

        // Get products
        const products = await Product.find(query).sort(sort);

        // Categories
        const categories = await Product.distinct("category");

        // Brands
        const brands = await Product.distinct("brand");

        // Latest 4 products
        const newProduct = await Product.find()
            .sort({ createdAt: -1 })
            .limit(4);

        return res.status(200).json({
            success: true,
            products,
            categories,
            brands,
            newProduct
        });

    } catch (error) {
        console.log("Get All Product Error:", error);

        return res.status(500).json({
            success: false,
            message: "Get All Product Internal Error",
            error: error.message
        });
    }
};


// =========================
// SINGLE PRODUCT
// =========================
export const singleProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        // Related products
        const relatedProduct = await Product.find({
            category: product.category,
            _id: {
                $ne: product._id
            }
        }).limit(4);

        return res.status(200).json({
            success: true,
            product,
            relatedProduct
        });

    } catch (error) {
        console.log("Single Product Error:", error);

        return res.status(500).json({
            success: false,
            message: "Single Product Internal Error",
            error: error.message
        });
    }
};


// =========================
// UPDATE PRODUCT DETAILS
// =========================
export const updateProduct = async (req, res) => {
    try {
        // Admin check
        if (req.user.role !== "admin") {
            return res.status(400).json({
                success: false,
                message: "You are not admin"
            });
        }

        const { id } = req.params;

        const {
            title,
            about,
            category,
            price,
            stock,
            brand
        } = req.body;

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        // Update only provided values
        if (title !== undefined) {
            product.title = title;
        }

        if (about !== undefined) {
            product.about = about;
        }

        if (category !== undefined) {
            product.category = category;
        }

        if (price !== undefined) {
            product.price = price;
        }

        if (stock !== undefined) {
            product.stock = stock;
        }

        if (brand !== undefined) {
            product.brand = brand;
        }

        await product.save();

        return res.status(200).json({
            success: true,
            message: "Product updated successfully",
            product
        });

    } catch (error) {
        console.log("Update Product Error:", error);

        return res.status(500).json({
            success: false,
            message: "Update Product Internal Error",
            error: error.message
        });
    }
};


// =========================
// UPDATE PRODUCT IMAGE
// =========================
export const updateProductImage = async (req, res) => {
    try {
        // Admin check
        if (req.user.role !== "admin") {
            return res.status(400).json({
                success: false,
                message: "You are not admin"
            });
        }

        const { id } = req.params;

        // Check file
        const file = req.file;

        if (!file) {
            return res.status(400).json({
                success: false,
                message: "No file uploaded"
            });
        }

        // Find product
        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        // Upload NEW image first
        const fileBuffer = BG(file);

        const result = await cloudinary.uploader.upload(
            fileBuffer.content
        );

        // Delete OLD image after new image uploaded successfully
        if (product.image?.id) {
            try {
                await cloudinary.uploader.destroy(
                    product.image.id
                );
            } catch (deleteError) {
                console.log(
                    "Old Image Delete Error:",
                    deleteError.message
                );
            }
        }

        // Save new image
        product.image = {
            id: result.public_id,
            url: result.secure_url
        };

        await product.save();

        return res.status(200).json({
            success: true,
            message: "Image updated successfully",
            image: product.image
        });

    } catch (error) {
        console.log(
            "Update Product Image Error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Image update failed",
            error: error.message
        });
    }
};