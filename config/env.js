require("dotenv").config();

module.exports = {
  PORT: process.env.PORT || 5000,
  PAYSTACK_SECRET: process.env.PAYSTACK_SECRET,
};