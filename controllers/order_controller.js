const admin = require("firebase-admin");

// 🛒 CREATE ORDER (ESCROW LOCKED)
exports.createOrder = async (req, res) => {
  try {
    const {
      buyerId,
      sellerId,
      productId,
      amount
    } = req.body;

    const orderRef = await admin.firestore().collection("orders").add({
      buyerId,
      sellerId,
      productId,
      amount,
      status: "pending",
      createdAt: new Date()
    });

    // 💰 ESCROW HOLD
    await admin.firestore().collection("escrow").add({
      orderId: orderRef.id,
      amount,
      status: "held",
      createdAt: new Date()
    });

    res.json({
      success: true,
      orderId: orderRef.id
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};