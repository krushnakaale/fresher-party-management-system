const QRCode = require("qrcode");
const Pass = require("../models/Pass");
const generatePassId = require("../utils/generatePassId");
const { generateSecureToken, hashToken } = require("../utils/hashToken");

/**
 * Creates a pass for a paid registration.
 * IMPORTANT: the raw QR token is returned ONLY here (once), so it can be
 * emailed/sent to the student. The database only ever stores its hash.
 */
const createPassForRegistration = async (registrationId) => {
  const existing = await Pass.findOne({ registrationId });
  if (existing) return { pass: existing, rawToken: null, alreadyExisted: true };

  const rawToken = generateSecureToken(32);
  const qrTokenHash = hashToken(rawToken);
  const passId = generatePassId();

  const pass = await Pass.create({
    registrationId,
    passId,
    qrTokenHash,
    status: "ACTIVE",
    entryStatus: "NOT_USED",
  });

  return { pass, rawToken, alreadyExisted: false };
};

/** Generates a QR code image (data URL) encoding the raw secure token. */
const generateQRCodeDataUrl = async (rawToken) => {
  return QRCode.toDataURL(rawToken, {
    errorCorrectionLevel: "M",
    margin: 2,
    width: 320,
  });
};

module.exports = { createPassForRegistration, generateQRCodeDataUrl };
