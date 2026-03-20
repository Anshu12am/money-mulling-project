const mongoose = require("mongoose");

const transictionSchema = new mongoose.Schema({
  sender: String,
  receiver: String,
  amount: Number,
  timestamp: Date
});

module.exports = mongoose.model("Transiction", transictionSchema);