const Pass = require("../models/Pass");
const Registration = require("../models/Registration");
const { hashToken } = require("../utils/hashToken");

// GET /api/pass/:token
// Public, but requires the exact secure token — this is effectively a
// possession-based credential (like a ticket link), not a guessable ID.
const getPassByToken = async (req, res, next) => {
  try {
    const tokenHash = hashToken(req.params.token);
    const pass = await Pass.findOne({ qrTokenHash: tokenHash });

    if (!pass || pass.status !== "ACTIVE") {
      return res.status(404).json({ success: false, message: "Pass not found" });
    }

    const registration = await Registration.findById(pass.registrationId);

    res.json({
      success: true,
      pass: {
        passId: pass.passId,
        entryStatus: pass.entryStatus,
        entryTime: pass.entryTime,
      },
      registration: {
        fullName: registration.fullName,
        department: registration.department,
        year: registration.year,
      },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { getPassByToken };
