const {
  verifyWebhookSignature,
  handlePaymentCaptured,
} = require("../services/paymentService");

/**
 * POST /api/payments/webhook
 * Razorpay webhook endpoint. This is the ONLY place a payment is ever
 * marked PAID. The route wiring in app.js ensures req.body here is the
 * raw Buffer (needed for signature verification) — see app.js comments.
 */
const handleWebhook = async (req, res) => {
  const signature = req.headers["x-razorpay-signature"];

  if (!signature || !verifyWebhookSignature(req.body, signature)) {
    return res.status(400).json({ success: false, message: "Invalid webhook signature" });
  }

  let event;
  try {
    event = JSON.parse(req.body.toString("utf8"));
  } catch (e) {
    return res.status(400).json({ success: false, message: "Malformed payload" });
  }

  // Always respond 200 quickly once signature is valid; process only the
  // event types we care about so Razorpay doesn't keep retrying others.
  if (event.event === "payment.captured") {
    try {
      await handlePaymentCaptured(event);
    } catch (err) {
      console.error("Webhook processing error:", err);
      // Still 200 — we don't want Razorpay hammering retries for a bug on
      // our side once the signature is verified; log and investigate.
    }
  }

  res.status(200).json({ success: true });
};

module.exports = { handleWebhook };
