const mongoose = require("mongoose");

const accountSchema = new mongoose.Schema({
  accountId: String,
  totalIn: Number,
  totalOut: Number,
  inCount: Number,
  outCount: Number,
  riskScore: Number,
  patterns: [String],
  suspicious: Boolean
});

module.exports = mongoose.model("Account", accountSchema);