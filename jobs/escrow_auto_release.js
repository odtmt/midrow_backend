const admin = require("firebase-admin");

exports.autoReleaseEscrow = async () => {
  const now = new Date();

  const snap = await admin.firestore()
    .collection("orders")
    .where("escrow", "==", true)
    .where("status", "==", "delivered")
    .get();

  snap.forEach(async (doc) => {
    const data = doc.data();

    const deliveredTime = data.deliveredAt?.toDate?.();

    if (!deliveredTime) return;

    const diffDays = (now - deliveredTime) / (1000 * 60 * 60 * 24);

    if (diffDays >= 7) {

      const sellerRef = admin.firestore().collection("users").doc(data.sellerId);

      await sellerRef.update({
        wallet: admin.firestore.FieldValue.increment(data.amount)
      });

      await doc.ref.update({
        status: "completed",
        escrowReleased: true
      });
    }
  });
};