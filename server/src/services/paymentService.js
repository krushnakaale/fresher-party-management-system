const crypto = require("crypto");
const razorpay = require("../config/razorpay");
const Payment = require("../models/Payment");
const Registration = require("../models/Registration");
const { createPassForRegistration, generateQRCodeDataUrl } = require("./passService");
const { sendPassEmail } = require("./emailService");
const { sendPassWhatsApp } = require("./whatsappService");

const TICKET_PAISE = Math.round(Number(process.env.EVENT_TICKET_PRICE || 300) * 100);
const CURRENCY = process.env.EVENT_CURRENCY || "INR";

/** Creates a Razorpay order for a registration. Amount is decided by the SERVER, never the client. */
const createOrderForRegistration = async (registration) => {
  const order = await razorpay.orders.create({
    amount: TICKET_PAISE,
    currency: CURRENCY,
    receipt: registration.registrationId,
    notes: { registrationId: registration.registrationId },
  });

  await Payment.create({
    registrationId: registration._id,
    razorpayOrderId: order.id,
    amount: TICKET_PAISE / 100,
    currency: CURRENCY,
    status: "CREATED",
  });

  return order;
};

/** Verifies the Razorpay webhook signature using the raw request body. */
const verifyWebhookSignature = (rawBody, signatureHeader) => {
  const expected = crypto
    .createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET)
    .update(rawBody)
    .digest("hex");
  return expected === signatureHeader;
};

/**
 * Processes a verified "payment.captured" webhook event end-to-end:
 * amount/currency/order checks, idempotency, marks PAID, generates the
 * pass, and fires notifications. This is the ONLY code path allowed to
 * mark a payment as PAID.
 */
const handlePaymentCaptured = async (event) => {
  const eventId = event.id;
  const paymentEntity = event.payload.payment.entity;
  const { order_id: orderId, id: paymentId, amount, currency } = paymentEntity;

  // Idempotency: if we've already processed this exact webhook event, stop.
  const alreadyProcessed = await Payment.findOne({ webhookEventId: eventId });
  if (alreadyProcessed) {
    return { ok: true, message: "Event already processed" };
  }

  const payment = await Payment.findOne({ razorpayOrderId: orderId });
  if (!payment) return { ok: false, message: "Unknown order" };

  if (payment.status === "PAID") {
    // Duplicate delivery of the webhook for an order already marked paid.
    return { ok: true, message: "Already paid" };
  }

  // Defense in depth: re-verify amount & currency server-side.
  if (amount !== TICKET_PAISE || currency !== CURRENCY) {
    payment.status = "FAILED";
    await payment.save();
    return { ok: false, message: "Amount/currency mismatch" };
  }

  payment.razorpayPaymentId = paymentId;
  payment.status = "PAID";
  payment.paidAt = new Date();
  payment.webhookEventId = eventId;
  await payment.save();

  const registration = await Registration.findById(payment.registrationId);
  registration.paymentStatus = "PAID";
  await registration.save();

  const { pass, rawToken } = await createPassForRegistration(registration._id);

  if (rawToken) {
    const qrDataUrl = await generateQRCodeDataUrl(rawToken);
    const passUrl = `${process.env.CLIENT_URL}/pass/${rawToken}`;

    const emailResult = await sendPassEmail({
      to: registration.email,
      fullName: registration.fullName,
      passId: pass.passId,
      eventName: process.env.EVENT_NAME || "Fresher's Party",
      qrDataUrl,
      passUrl,
    });
    pass.emailStatus = emailResult.success ? "SENT" : "FAILED";

    const waResult = await sendPassWhatsApp({
      mobile: registration.mobile,
      fullName: registration.fullName,
      passId: pass.passId,
      passUrl,
    });
    pass.whatsappStatus = waResult.success ? "SENT" : "FAILED";

    await pass.save();
  }

  return { ok: true, message: "Payment processed" };
};

module.exports = { createOrderForRegistration, verifyWebhookSignature, handlePaymentCaptured, TICKET_PAISE, CURRENCY };
