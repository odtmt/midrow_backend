const admin = require("firebase-admin");

// 📦 CREATE PRODUCT
exports.createProduct = async (req, res) => {
  try {
    const { title, price, description, sellerId, image } = req.body;

    const productRef = await admin.firestore().collection("products").add({
      title,
      price,
      description,
      sellerId,
      image,
      createdAt: new Date(),
      active: true
    });

    res.json({
      success: true,
      productId: productRef.id
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// 📦 GET ALL PRODUCTS
exports.getProducts = async (req, res) => {
  try {
    const snap = await admin.firestore().collection("products").get();

    const products = [];

    snap.forEach(doc => {
      products.push({ id: doc.id, ...doc.data() });
    });

    res.json({ success: true, products });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};