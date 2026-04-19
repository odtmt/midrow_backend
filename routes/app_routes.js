const express = require("express");
const router = express.Router();

const product = require("../controllers/product_controller");
const order = require("../controllers/order_controller");
const escrow = require("../controllers/escrow_controller");

// 📦 PRODUCTS
router.post("/product/create", product.createProduct);
router.get("/products", product.getProducts);

// 🛒 ORDERS
router.post("/order/create", order.createOrder);

// 💰 ESCROW
router.post("/escrow/release", escrow.releasePayment);

module.exports = router;