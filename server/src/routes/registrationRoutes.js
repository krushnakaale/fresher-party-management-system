const express = require("express");
const { body, param } = require("express-validator");
const {
  getEventDetails,
  createRegistration,
  getRegistrationStatus,
} = require("../controllers/registrationController");
const { registrationLimiter } = require("../middleware/rateLimiter");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

router.get("/event", getEventDetails);

router.post(
  "/registrations",
  registrationLimiter,
  [
    body("fullName").trim().isLength({ min: 2, max: 100 }).withMessage("Full name is required"),
    body("email").isEmail().withMessage("Valid email is required").normalizeEmail(),
    body("mobile").matches(/^[6-9]\d{9}$/).withMessage("Valid 10-digit Indian mobile number required"),
    body("rollNumber").trim().isLength({ min: 2, max: 30 }).withMessage("Roll number is required"),
    body("department").trim().isLength({ min: 2, max: 60 }).withMessage("Department is required"),
    body("year").isIn(["FE", "SE", "TE", "BE"]).withMessage("Valid year is required"),
  ],
  validateRequest,
  createRegistration
);

router.get(
  "/registrations/:registrationId/status",
  [param("registrationId").trim().notEmpty()],
  validateRequest,
  getRegistrationStatus
);

module.exports = router;
