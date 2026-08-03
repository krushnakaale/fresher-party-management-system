const mongoose = require("mongoose");
const Pass = require("../models/Pass");
const Registration = require("../models/Registration");
const EntryLog = require("../models/EntryLog");
const { hashToken } = require("../utils/hashToken");

// POST /api/verify-entry   { token }
// Requires admin/volunteer authentication (see verificationRoutes.js).
const verifyEntry = async (req, res, next) => {
  try {
    const { token } = req.body;
    if (!token) {
      return res.status(400).json({ success: false, message: "Token is required" });
    }

    const tokenHash = hashToken(token);
    const pass = await Pass.findOne({ qrTokenHash: tokenHash });

    if (!pass || pass.status !== "ACTIVE") {
      await EntryLog.create({ result: "INVALID", verifiedBy: req.admin._id, reason: "Pass not found" });
      return res.status(404).json({ success: false, result: "INVALID", message: "Invalid QR pass" });
    }

    const registration = await Registration.findById(pass.registrationId);

    if (!registration || registration.paymentStatus !== "PAID") {
      await EntryLog.create({
        passId: pass._id,
        registrationId: pass.registrationId,
        result: "PAYMENT_PENDING",
        verifiedBy: req.admin._id,
      });
      return res.status(403).json({ success: false, result: "PAYMENT_PENDING", message: "Payment not completed" });
    }

    if (pass.entryStatus === "USED") {
      await EntryLog.create({
        passId: pass._id,
        registrationId: pass.registrationId,
        result: "ALREADY_USED",
        verifiedBy: req.admin._id,
      });
      return res.status(409).json({
        success: false,
        result: "ALREADY_USED",
        message: "This pass has already been used",
        entryTime: pass.entryTime,
      });
    }

    // Atomic, race-safe update: only succeeds if entryStatus is still NOT_USED.
    // This prevents two volunteers scanning the same QR at the same instant
    // from both getting a "success" result.
    const updated = await Pass.findOneAndUpdate(
      { _id: pass._id, entryStatus: "NOT_USED" },
      { entryStatus: "USED", entryTime: new Date(), verifiedBy: req.admin._id },
      { new: true }
    );

    if (!updated) {
      // Lost the race — someone else just marked it USED.
      await EntryLog.create({
        passId: pass._id,
        registrationId: pass.registrationId,
        result: "ALREADY_USED",
        verifiedBy: req.admin._id,
      });
      return res.status(409).json({ success: false, result: "ALREADY_USED", message: "This pass has already been used" });
    }

    await EntryLog.create({
      passId: pass._id,
      registrationId: pass.registrationId,
      result: "SUCCESS",
      verifiedBy: req.admin._id,
    });

    res.json({
      success: true,
      result: "SUCCESS",
      message: "Entry allowed",
      student: {
        fullName: registration.fullName,
        department: registration.department,
        year: registration.year,
      },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { verifyEntry };
