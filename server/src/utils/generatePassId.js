const crypto = require("crypto");

/** Human-friendly, non-guessable pass ID for display purposes (not used for auth). */
const generatePassId = () => {
  const random = crypto.randomBytes(4).toString("hex").toUpperCase();
  const year = new Date().getFullYear();
  return `FP-${year}-${random}`;
};

module.exports = generatePassId;
