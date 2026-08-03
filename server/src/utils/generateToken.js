const jwt = require("jsonwebtoken");

/**
 * Generates a signed JWT for an admin/volunteer session.
 * The token is set as an HTTP-only cookie by the controller, never
 * returned in the JSON body, so it cannot be read by client JS.
 */
const generateToken = (admin) => {
  return jwt.sign(
    { id: admin._id, role: admin.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
  );
};

const setTokenCookie = (res, token) => {
  const isProd = process.env.NODE_ENV === "production";
  res.cookie(process.env.JWT_COOKIE_NAME || "fp_admin_token", token, {
    httpOnly: true,
    secure: isProd, // HTTPS only in production
    sameSite: isProd ? "strict" : "lax",
    maxAge: 24 * 60 * 60 * 1000, // 1 day
    path: "/",
  });
};

const clearTokenCookie = (res) => {
  res.clearCookie(process.env.JWT_COOKIE_NAME || "fp_admin_token", {
    httpOnly: true,
    path: "/",
  });
};

module.exports = { generateToken, setTokenCookie, clearTokenCookie };
