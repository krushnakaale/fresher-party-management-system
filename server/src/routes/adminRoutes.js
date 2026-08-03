const express = require("express");
const { body } = require("express-validator");
const {
  getDashboardStats,
  listRegistrations,
  listPayments,
  listEntryLogs,
  listVolunteers,
  createVolunteer,
} = require("../controllers/adminController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

router.use(protect);

// Available to both roles — volunteers see it but with no personal data
// exposed beyond names in entry logs, matching the security plan.
router.get("/dashboard", authorize("SUPER_ADMIN", "VOLUNTEER"), getDashboardStats);
router.get("/entries", authorize("SUPER_ADMIN", "VOLUNTEER"), listEntryLogs);

// SUPER_ADMIN only — full student & payment data.
router.get("/registrations", authorize("SUPER_ADMIN"), listRegistrations);
router.get("/payments", authorize("SUPER_ADMIN"), listPayments);
router.get("/volunteers", authorize("SUPER_ADMIN"), listVolunteers);
router.post(
  "/volunteers",
  authorize("SUPER_ADMIN"),
  [
    body("name").trim().isLength({ min: 2 }),
    body("email").isEmail().normalizeEmail(),
    body("password").isLength({ min: 8 }).withMessage("Password must be at least 8 characters"),
  ],
  validateRequest,
  createVolunteer
);

module.exports = router;
