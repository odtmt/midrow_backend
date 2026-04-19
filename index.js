const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// 🔐 MIDDLEWARES (must come first)
app.use(cors());
app.use(express.json());

// ==========================
// 📦 ROUTES
// ==========================
app.use("/api/app", require("./routes/app_routes"));

// (optional if you have payment system)
// app.use("/api/payment", require("./routes/payment_routes"));

// ==========================
// 🧪 TEST ROUTE
// ==========================
app.get("/", (req, res) => {
  res.status(200).send("Midrow backend is running 🚀");
});

// ==========================
// 🚀 START SERVER (RENDER SAFE)
// ==========================
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("===================================");
  console.log("🚀 Midrow Backend Running");
  console.log(`📡 Port: ${PORT}`);
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log("===================================");
});