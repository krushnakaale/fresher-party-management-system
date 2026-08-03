const mongoose = require("mongoose");

const entryLogSchema = new mongoose.Schema(
  {
    passId: { type: mongoose.Schema.Types.ObjectId, ref: "Pass" },
    registrationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Registration",
    },
    verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin" },
    result: {
      type: String,
      enum: ["SUCCESS", "ALREADY_USED", "INVALID", "PAYMENT_PENDING"],
      required: true,
    },
    timestamp: { type: Date, default: Date.now },
    reason: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("EntryLog", entryLogSchema);
