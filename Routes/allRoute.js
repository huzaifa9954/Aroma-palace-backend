import express from "express"
import { login, registration, userData } from "../Controller/user.js";
import userAuthmiddleware from "../middleware/authMiddleware.js";
import uploadFile from "../middleware/multer.js";
import { createProduct, getAllProduct, singleProduct, updateProduct, updateProductImage } from "../Controller/product.js";
import { addToCart, fetchCart, removeFromCart, updateCart } from "../Controller/cart.js";
import { addAddress, allAddress, deleteAddress, singleAddress } from "../Controller/address.js";
import { allOrders, allOrdersAdmin, getState, newOrderCOD, singleOrder, updateStatus } from "../Controller/order.js";
const routes = express.Router()

// user
routes.route("/registration").post(registration)
routes.route("/login").post(login)
routes.route("/userdata").get(userAuthmiddleware,userData)


// Products
routes.route("/product/new").post(userAuthmiddleware,uploadFile,createProduct)
routes.route("/product/all").get(getAllProduct)
routes.route("/product/:id").get(singleProduct)
routes.route("/product/:id").put(userAuthmiddleware,updateProduct)
routes.route("/product/:id").post(userAuthmiddleware,uploadFile,updateProductImage)


// Carts
routes.route("/cart/add").post(userAuthmiddleware,addToCart)
routes.route("/cart/remove/:id").delete(userAuthmiddleware,removeFromCart)
routes.route("/cart/update").put(userAuthmiddleware,updateCart)
routes.route("/cart/all").get(userAuthmiddleware,fetchCart)

// Address
routes.route("/address/add").post(userAuthmiddleware,addAddress)
routes.route("/address/all").get(userAuthmiddleware,allAddress)
routes.route("/address/:id").get(userAuthmiddleware,singleAddress)
routes.route("/address/:id").delete(userAuthmiddleware,deleteAddress)


// Orders
routes.route("/order/new/cod").post(userAuthmiddleware,newOrderCOD)
routes.route("/order/all").get(userAuthmiddleware,allOrders)
routes.route("/order/admin/all").get(userAuthmiddleware,allOrdersAdmin)
routes.route("/order/:id").get(userAuthmiddleware,singleOrder)
routes.route("/order/:id").post(userAuthmiddleware,updateStatus)

// State
routes.route("/order/:id").get(userAuthmiddleware,getState)


export default routes;