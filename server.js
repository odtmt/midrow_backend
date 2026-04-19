const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors({
  origin: "*", // tighten later in production
}));

app.use(express.json({ limit: "10mb" }));

// Routes
app.use("/api/app", require("./routes/app_routes"));
app.use("/webhook", require("./routes/webhook_routes"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("🚀 MidRow Production Server Running on port", PORT);
});
const validate = require("./middleware/validate");

app.use(validate);