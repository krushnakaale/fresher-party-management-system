const argon2 = require("argon2");
const Admin = require("../models/Admin");
const { generateToken, setTokenCookie, clearTokenCookie } = require("../utils/generateToken");

const MAX_FAILED_ATTEMPTS = 5;
const LOCK_TIME_MS = 15 * 60 * 1000;

// POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password are required" });
    }

    const admin = await Admin.findOne({ email: email.toLowerCase() }).select("+passwordHash");
    if (!admin) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    if (admin.lockUntil && admin.lockUntil > Date.now()) {
      return res.status(423).json({ success: false, message: "Account temporarily locked. Try again later." });
    }

    if (!admin.isActive) {
      return res.status(403).json({ success: false, message: "Account is disabled" });
    }

    const valid = await argon2.verify(admin.passwordHash, password);
    if (!valid) {
      admin.failedLoginAttempts += 1;
      if (admin.failedLoginAttempts >= MAX_FAILED_ATTEMPTS) {
        admin.lockUntil = new Date(Date.now() + LOCK_TIME_MS);
        admin.failedLoginAttempts = 0;
      }
      await admin.save();
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    admin.failedLoginAttempts = 0;
    admin.lockUntil = undefined;
    admin.lastLoginAt = new Date();
    await admin.save();

    const token = generateToken(admin);
    setTokenCookie(res, token);

    res.json({
      success: true,
      admin: { id: admin._id, name: admin.name, email: admin.email, role: admin.role },
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/auth/logout
const logout = async (req, res) => {
  clearTokenCookie(res);
  res.json({ success: true, message: "Logged out" });
};

// GET /api/auth/me
const me = async (req, res) => {
  res.json({
    success: true,
    admin: {
      id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
      role: req.admin.role,
    },
  });
};

module.exports = { login, logout, me };
