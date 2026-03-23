const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

// ================= MIDDLEWARE =================
app.use(cors());
app.use(express.json());

// ================= ROUTES =================
const dataRoutes = require("./routes/dataRoutes");

app.use("/api", dataRoutes);

// ✅ ROOT ROUTE (FIXES "Cannot GET /")
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// ✅ TEST ROUTE
app.get("/check", (req, res) => {
  res.send("SERVER WORKING");
});

// ================= DATABASE =================
mongoose.connect("mongodb://127.0.0.1:27017/mis-dashboard")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("DB Error:", err));

// ================= START SERVER =================
const PORT = 5002;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});