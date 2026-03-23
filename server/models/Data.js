const mongoose = require("mongoose");

const DataSchema = new mongoose.Schema({
  data: Object, // 🔥 IMPORTANT
  uploadedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Data", DataSchema);