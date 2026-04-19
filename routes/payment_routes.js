const express = require("express");
const router = express.Router();

const controller = require("../controllers/payment_controller");

// 💰 PAYMENT ROUTES
router.post("/initialize", controller.initializePayment);
router.post("/verify", controller.verifyPayment);

// 🏦 RECIPIENT + TRANSFER
router.post("/recipient", controller.createRecipient);
router.post("/transfer", controller.transfer);

// 💰 WALLET UPDATE (IMPORTANT FOR MIDROW)
router.post("/wallet/update", controller.updateWallet);

module.exports = router;