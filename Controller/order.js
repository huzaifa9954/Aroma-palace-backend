import Order from "../models/Order.js"
import Cart from "../models/Cart.js"
import Product from '../models/product.js'
// +++++++++++++
// newOrderCOD 
// ++++++++++++++
export const newOrderCOD = async (req, res) => {
    try {

        const { method, phone, address } = req.body;

        const cart = await Cart.find({
            user: req.user._id
        }).populate({
            path: "product",
            select: "title price stock sold"
        });

        if (cart.length === 0) {
            return res.status(400).json({
                message: "Your Cart Is Empty"
            });
        }

        let subTotal = 0;

        const items = cart.map((i) => {

            const itemSubTotal = i.product.price * i.quantity;

            subTotal += itemSubTotal;

            return {
                product: i.product._id,
                quantity: i.quantity
            };
        });

        const order = await Order.create({
            items,
            method,
            paymentInfo: "Cash on Delivery",
            user: req.user._id,
            phone,
            address,
            status: "pending",
            subTotal
        });

        for (let i of order.items) {

            const product = await Product.findById(i.product);

            if (product) {
                product.stock -= i.quantity;
                product.sold += i.quantity;

                await product.save();
            }
        }

        await Cart.deleteMany({
            user: req.user._id
        });

        return res.status(200).json({
            message: "Order created successfully",
            order
        });

    } catch (error) {
        console.log(error);
    }
};

// +++++++++++
// allOrders
// +++++++++++

export const allOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id })
        return res.status(200).json({ orders: orders.reverse() })
    } catch (error) {
        console.log(error)
    }
}

// +++++++++++
// allOrdersAdmin
// +++++++++++

export const allOrdersAdmin = async (req, res) => {
    try {
        if (req.user.role !== "admin") {
            return res.status(400).json({
                message: "You are not Admin"
            })
        }
        const order = await Order.find().populate("user").sort({
            createdAt: -1
        })
        return res.status(200).json({ order })
    } catch (error) {

    }
}

// +++++++++++
// singleOrder
// +++++++++++

export const singleOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id).
            populate("items.product").
            populate("user")
        res.status(200).json({ order })
    } catch (error) {
        console.log(error)
    }
}


// +++++++++++++
// updateStatus
// ++++++++++++++
export const updateStatus = async (req, res) => {
    try {
        if (req.user.role !== "admin") {
            return res.status(400).json({ message: "You are not admin" })
        }
        const order = await Order.findById(req.params.id)
        const { status } = req.body;
        order.status = status
        await order.save()
        res.status(200).json({ message: "Order status updated successfully", order })

    } catch (error) {
        console.log(error)
    }
}

// +++++++++++++
// getState
// ++++++++++++++

export const getState = async (req, res) => {

    try {

        if (req.user.role !== "admin") {
            return res.status(400).json({
                message: "You are not admin"
            })
        }

        const cod = await Order.countDocuments({
            method: "cod"
        })

        const product = await Product.find()

        const data = product.map((prod) => ({
            name: prod.title,
            sold: prod.sold
        }))

        res.status(200).json({
            cod,
            data
        })

    } catch (error) {

        console.log(error)

        return res.status(500).json({
            message: "getState Internal Error"
        })
    }
}