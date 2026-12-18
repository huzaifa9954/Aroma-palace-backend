import Cart from '../models/Cart.js'
import Product from '../models/product.js'

// +++++++++++++
// addToCart
// +++++++++++++

export const addToCart = async (req, res) => {
    try {
        const { product } = req.body
        const cart = await Cart.findOne({
            product: product,
            user: req.user._id
        }).populate("product")

        if (cart) {
            if (cart.product.stock === cart.quantity) {
                return res.status(400).json({
                    message: "Out of Stock"
                })
            }
            cart.quantity = cart.quantity + 1
            await cart.save()
            return res.status(200).json({
                message: "Add to cart"
            })
        }

        const cartProduct = await Product.findById(product)
        if (cartProduct.stock === 0) {
            return res.status(400).json({
                message: "Out of Stock"
            })
        }
        await Cart.create({
            quantity: 1,
            product: product,
            user: req.user._id
        })
        return res.status(200).json({
            message: "Added to cart"
        })
    } catch (error) {
        console.log(error)
    }
}


// +++++++++++++
// removeFromCart
// +++++++++++++
export const removeFromCart = async (req, res) => {

    try {

        const cart = await Cart.findOne({
            _id: req.params.id,
            user: req.user._id
        })

        if (!cart) {
            return res.status(404).json({
                message: "Cart item not found"
            })
        }

        await Cart.deleteOne({
            _id: req.params.id,
            user: req.user._id
        })

        return res.status(200).json({
            message: "Remove from cart"
        })

    } catch (error) {
        console.log(error)

        return res.status(500).json({
            message: "Server error"
        })
    }
}


// +++++++++++++
// updateCart
// +++++++++++++

export const updateCart = async (req, res) => {

    try {

        const { action } = req.query
        const { id } = req.body

        const cart = await Cart.findOne({
            _id: id,
            user: req.user._id
        }).populate("product")

        if (!cart) {
            return res.status(404).json({
                message: "Cart item not found"
            })
        }

        if (!cart.product) {
            return res.status(404).json({
                message: "Product not found"
            })
        }

        // Increase Quantity
        if (action === "inc") {

            if (cart.quantity < cart.product.stock) {

                cart.quantity++

                await cart.save()

                return res.status(200).json({
                    message: "Cart updated successfully",
                    cart
                })
            }

            return res.status(400).json({
                message: "Out of stock"
            })
        }

        // Decrease Quantity
        if (action === "dec") {

            if (cart.quantity > 1) {

                cart.quantity--

                await cart.save()

                return res.status(200).json({
                    message: "Cart updated successfully",
                    cart
                })
            }

            return res.status(400).json({
                message: "You have only 1 item left in your cart"
            })
        }

        // Invalid Action
        return res.status(400).json({
            message: "Invalid action"
        })

    } catch (error) {

        console.log(error)

        return res.status(500).json({
            message: "Server error"
        })
    }
}



// +++++++++++++
// fetchCart
// +++++++++++++

export const fetchCart = async (req, res) => {
    try {
        const cart = await Cart.find({ user: req.user._id }).populate("product")
        const sumOfQuantity = cart.reduce(
            (total, item) => total + item.quantity, 0
        )
        let subTotal = 0;
        cart.forEach((i)=>{
            const itemSubTotal = i.product.price * i.quantity
            subTotal += itemSubTotal
        })
        return res.status(200).json({
            cart,subTotal,sumOfQuantity
        })
    } catch (error) {
        console.log(error)
    }
}