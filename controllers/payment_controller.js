const paystack = require("../services/paystack_service");

// 💰 INIT PAYMENT (START PAYMENT)
exports.initializePayment = async (req, res) => {
  try {
    const { email, amount } = req.body;

    const data = await paystack.initializePayment(email, amount);

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// 🔍 VERIFY PAYMENT (AFTER USER PAYS)
exports.verifyPayment = async (req, res) => {
  try {
    const { reference } = req.body;

    const data = await paystack.verifyPayment(reference);

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// 🏦 CREATE BANK RECIPIENT (FOR SELLERS)
exports.createRecipient = async (req, res) => {
  try {
    const { name, accountNumber, bankCode } = req.body;

    const data = await paystack.createRecipient(
      name,
      accountNumber,
      bankCode
    );

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// 💸 TRANSFER MONEY TO SELLER
exports.transfer = async (req, res) => {
  try {
    const { amount, recipientCode } = req.body;

    const data = await paystack.transfer(amount, recipientCode);

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};