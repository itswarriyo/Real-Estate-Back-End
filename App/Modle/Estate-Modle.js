const mongoose = require("mongoose");

const enquerySchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true
  },

  email: {
    type: String,
    trim: true,
    lowercase: true
  },

  phone: {
    type: String,
    trim: true
  },
    message: {
    type: String,
    trim: true
  }

}, {
  timestamps: true
});

module.exports = mongoose.model("Portfolio-Response", enquerySchema);