const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");

/**
 * Verifies the JWT stored in the HTTP-only cookie and attaches the
 * authenticated admin document to req.admin. Never trusts a token
 * passed any other way (e.g. Authorization header) for this app.
 */
const protect = async (req, res, next) => {
  try {
    const cookieName = process.env.JWT_COOKIE_NAME || "fp_admin_token";
    const token = req.cookies?.[cookieName];

    if (!token) {
      return res.status(401).json({ success: false, message: "Not authenticated" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await Admin.findById(decoded.id);

    if (!admin || !admin.isActive) {
      return res.status(401).json({ success: false, message: "Session invalid" });
    }

    req.admin = admin;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Not authenticated" });
  }
};

module.exports = { protect };
