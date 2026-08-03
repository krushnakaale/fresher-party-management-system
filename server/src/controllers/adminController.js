const argon2 = require("argon2");
const Registration = require("../models/Registration");
const Payment = require("../models/Payment");
const Pass = require("../models/Pass");
const EntryLog = require("../models/EntryLog");
const Admin = require("../models/Admin");

// GET /api/admin/dashboard
const getDashboardStats = async (req, res, next) => {
  try {
    const [totalStudents, paidStudents, pendingPayments, entryCompleted] = await Promise.all([
      Registration.countDocuments({}),
      Registration.countDocuments({ paymentStatus: "PAID" }),
      Registration.countDocuments({ paymentStatus: "PENDING" }),
      Pass.countDocuments({ entryStatus: "USED" }),
    ]);

    res.json({
      success: true,
      stats: {
        totalStudents,
        paidStudents,
        pendingPayments,
        entryCompleted,
        entryPending: paidStudents - entryCompleted,
      },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/admin/registrations
const listRegistrations = async (req, res, next) => {
  try {
    const { page = 1, limit = 25, search = "" } = req.query;
    const filter = search
      ? {
          $or: [
            { fullName: new RegExp(search, "i") },
            { rollNumber: new RegExp(search, "i") },
            { email: new RegExp(search, "i") },
          ],
        }
      : {};

    const [items, total] = await Promise.all([
      Registration.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(Number(limit)),
      Registration.countDocuments(filter),
    ]);

    res.json({ success: true, items, total, page: Number(page), limit: Number(limit) });
  } catch (err) {
    next(err);
  }
};

// GET /api/admin/payments
const listPayments = async (req, res, next) => {
  try {
    const { page = 1, limit = 25 } = req.query;
    const [items, total] = await Promise.all([
      Payment.find({})
        .populate("registrationId", "fullName rollNumber email")
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(Number(limit)),
      Payment.countDocuments({}),
    ]);
    res.json({ success: true, items, total, page: Number(page), limit: Number(limit) });
  } catch (err) {
    next(err);
  }
};

// GET /api/admin/entries
const listEntryLogs = async (req, res, next) => {
  try {
    const { page = 1, limit = 25 } = req.query;
    const [items, total] = await Promise.all([
      EntryLog.find({})
        .populate("registrationId", "fullName rollNumber department year")
        .populate("verifiedBy", "name role")
        .sort({ timestamp: -1 })
        .skip((page - 1) * limit)
        .limit(Number(limit)),
      EntryLog.countDocuments({}),
    ]);
    res.json({ success: true, items, total, page: Number(page), limit: Number(limit) });
  } catch (err) {
    next(err);
  }
};

// GET /api/admin/volunteers  (SUPER_ADMIN only)
const listVolunteers = async (req, res, next) => {
  try {
    const volunteers = await Admin.find({}).select("-passwordHash").sort({ createdAt: -1 });
    res.json({ success: true, volunteers });
  } catch (err) {
    next(err);
  }
};

// POST /api/admin/volunteers  (SUPER_ADMIN only)
const createVolunteer = async (req, res, next) => {
  try {
    const { name, email, password, role = "VOLUNTEER" } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "Name, email, and password are required" });
    }
    if (!["SUPER_ADMIN", "VOLUNTEER"].includes(role)) {
      return res.status(400).json({ success: false, message: "Invalid role" });
    }

    const passwordHash = await argon2.hash(password);
    const admin = await Admin.create({ name, email: email.toLowerCase(), passwordHash, role });

    res.status(201).json({
      success: true,
      volunteer: { id: admin._id, name: admin.name, email: admin.email, role: admin.role },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getDashboardStats,
  listRegistrations,
  listPayments,
  listEntryLogs,
  listVolunteers,
  createVolunteer,
};
