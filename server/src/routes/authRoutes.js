const express = require("express");
const { body } = require("express-validator");
const { login, logout, me } = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");
const { loginLimiter } = require("../middleware/rateLimiter");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

router.post(
  "/login",
  loginLimiter,
  [
    body("email").isEmail().withMessage("Valid email required").normalizeEmail(),
    body("password").isLength({ min: 6 }).withMessage("Password required"),
  ],
  validateRequest,
  login
);

router.post("/logout", protect, logout);
router.get("/me", protect, me);

module.exports = router;
