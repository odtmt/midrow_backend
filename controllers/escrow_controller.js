const admin = require("firebase-admin");

// 🔓 RELEASE MONEY TO SELLER
exports.releasePayment = async (req, res) => {
  try {
    const { orderId } = req.body;

    const orderRef = await admin.firestore().collection("orders").doc(orderId);
    const order = await orderRef.get();

    if (!order.exists) {
      return res.status(404).json({ success: false });
    }

    const data = order.data();

    const sellerRef = admin.firestore().collection("users").doc(data.sellerId);

    await admin.firestore().runTransaction(async (t) => {
      const seller = await t.get(sellerRef);

      const currentWallet = seller.data().wallet || 0;

      t.update(sellerRef, {
        wallet: currentWallet + data.amount
      });

      t.update(orderRef, {
        status: "completed"
      });
    });

    res.json({ success: true, message: "Payment released to seller" });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};