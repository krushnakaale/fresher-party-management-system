const express = require("express");
const { body } = require("express-validator");
const { verifyEntry } = require("../controllers/verificationController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");
const { verifyLimiter } = require("../middleware/rateLimiter");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

router.post(
  "/verify-entry",
  protect,
  authorize("SUPER_ADMIN", "VOLUNTEER"),
  verifyLimiter,
  [body("token").isHexadecimal().withMessage("Invalid token")],
  validateRequest,
  verifyEntry
);

module.exports = router;
