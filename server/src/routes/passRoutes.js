const express = require("express");
const { param } = require("express-validator");
const { getPassByToken } = require("../controllers/passController");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

router.get(
  "/:token",
  [param("token").isHexadecimal().isLength({ min: 32 }).withMessage("Invalid pass link")],
  validateRequest,
  getPassByToken
);

module.exports = router;
