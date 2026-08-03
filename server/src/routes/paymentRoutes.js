const express = require("express");
const { handleWebhook } = require("../controllers/paymentController");

const router = express.Router();

// NOTE: raw-body parsing for this route is configured in app.js
// (express.raw()) so the webhook signature can be verified against the
// exact bytes Razorpay sent.
router.post("/webhook", handleWebhook);

module.exports = router;
