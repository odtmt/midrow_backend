const express = require("express");
const router = express.Router();

const webhook = require("../controllers/paystack_webhook_controller");

router.post("/paystack", webhook.paystackWebhook);

module.exports = router;