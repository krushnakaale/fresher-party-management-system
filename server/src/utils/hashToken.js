const crypto = require("crypto");

/** Generates a cryptographically random URL-safe token (used as the raw QR value). */
const generateSecureToken = (bytes = 32) => {
  return crypto.randomBytes(bytes).toString("hex");
};

/** One-way SHA-256 hash of a raw token — this is what's stored in the DB, never the raw token. */
const hashToken = (rawToken) => {
  return crypto.createHash("sha256").update(rawToken).digest("hex");
};

module.exports = { generateSecureToken, hashToken };
