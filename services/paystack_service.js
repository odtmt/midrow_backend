const axios = require("axios");

const PAYSTACK_SECRET = process.env.PAYSTACK_SECRET_KEY;

const headers = {
  Authorization: `Bearer ${PAYSTACK_SECRET}`,
  "Content-Type": "application/json",
};

// 🔹 INIT PAYMENT
exports.initializePayment = async (email, amount) => {
  const res = await axios.post(
    "https://api.paystack.co/transaction/initialize",
    {
      email,
      amount: amount * 100, // convert to kobo
    },
    { headers }
  );

  return res.data;
};

// 🔹 VERIFY PAYMENT
exports.verifyPayment = async (reference) => {
  const res = await axios.get(
    `https://api.paystack.co/transaction/verify/${reference}`,
    { headers }
  );

  return res.data;
};