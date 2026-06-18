const mongoose = require("mongoose");


const EmailSchema = new mongoose.Schema({
  subject: {
    type: String,
    required: true,
  },

  body: {
    type: String,
    required: true,
  },

  recipients: [String],

  status: {
    type: String,
    default: "Success",
  },

  sentAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Email", EmailSchema);