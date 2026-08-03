const mongoose = require("mongoose");

const passSchema = new mongoose.Schema(
  {
    registrationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Registration",
      required: true,
      unique: true,
      index: true,
    },
    passId: { type: String, required: true, unique: true },
    qrTokenHash: { type: String, required: true, unique: true, index: true },
    status: {
      type: String,
      enum: ["ACTIVE", "REVOKED"],
      default: "ACTIVE",
    },
    entryStatus: {
      type: String,
      enum: ["NOT_USED", "USED"],
      default: "NOT_USED",
      index: true,
    },
    entryTime: { type: Date },
    verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin" },
    emailStatus: {
      type: String,
      enum: ["PENDING", "SENT", "FAILED"],
      default: "PENDING",
    },
    whatsappStatus: {
      type: String,
      enum: ["PENDING", "SENT", "FAILED"],
      default: "PENDING",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Pass", passSchema);
