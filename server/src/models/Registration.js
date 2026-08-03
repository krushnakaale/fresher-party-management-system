const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 100 },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    mobile: {
      type: String,
      required: true,
      trim: true,
      match: /^[6-9]\d{9}$/,
    },
    rollNumber: { type: String, required: true, trim: true, uppercase: true },
    department: { type: String, required: true, trim: true },
    year: {
      type: String,
      required: true,
      enum: ["FE", "SE", "TE", "BE"],
    },
    registrationId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    paymentStatus: {
      type: String,
      enum: ["PENDING", "PAID", "FAILED"],
      default: "PENDING",
      index: true,
    },
  },
  { timestamps: true }
);

// Prevent duplicate registration by same roll number + email combination
registrationSchema.index({ rollNumber: 1, email: 1 }, { unique: true });

module.exports = mongoose.model("Registration", registrationSchema);
