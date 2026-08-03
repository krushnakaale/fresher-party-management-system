const crypto = require("crypto");
const Registration = require("../models/Registration");
const { createOrderForRegistration } = require("../services/paymentService");

const generateRegistrationId = () => {
  const random = crypto.randomBytes(4).toString("hex").toUpperCase();
  return `REG-${Date.now().toString(36).toUpperCase()}-${random}`;
};

// GET /api/event
const getEventDetails = async (req, res) => {
  res.json({
    success: true,
    event: {
      name: process.env.EVENT_NAME || "Fresher's Night",
      price: Number(process.env.EVENT_TICKET_PRICE || 300),
      currency: process.env.EVENT_CURRENCY || "INR",
    },
  });
};

// POST /api/registrations
const createRegistration = async (req, res, next) => {
  try {
    const { fullName, email, mobile, rollNumber, department, year } = req.body;

    const existing = await Registration.findOne({
      rollNumber: rollNumber.trim().toUpperCase(),
      email: email.trim().toLowerCase(),
    });

    if (existing) {
      if (existing.paymentStatus === "PAID") {
        return res.status(409).json({
          success: false,
          message: "This roll number is already registered and paid.",
        });
      }
      // Pending/failed registration exists — reuse it and create a fresh order.
      const order = await createOrderForRegistration(existing);
      return res.status(200).json({
        success: true,
        registration: { id: existing._id, registrationId: existing.registrationId },
        order: { id: order.id, amount: order.amount, currency: order.currency, keyId: process.env.RAZORPAY_KEY_ID },
      });
    }

    const registration = await Registration.create({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      mobile: mobile.trim(),
      rollNumber: rollNumber.trim().toUpperCase(),
      department: department.trim(),
      year,
      registrationId: generateRegistrationId(),
      paymentStatus: "PENDING",
    });

    const order = await createOrderForRegistration(registration);

    res.status(201).json({
      success: true,
      registration: { id: registration._id, registrationId: registration.registrationId },
      order: { id: order.id, amount: order.amount, currency: order.currency, keyId: process.env.RAZORPAY_KEY_ID },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/registrations/:registrationId/status
const getRegistrationStatus = async (req, res, next) => {
  try {
    const registration = await Registration.findOne({
      registrationId: req.params.registrationId,
    });
    if (!registration) {
      return res.status(404).json({ success: false, message: "Registration not found" });
    }
    res.json({
      success: true,
      status: registration.paymentStatus,
      registrationId: registration.registrationId,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { getEventDetails, createRegistration, getRegistrationStatus };
