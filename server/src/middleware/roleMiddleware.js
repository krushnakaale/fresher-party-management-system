/**
 * Restricts a route to specific admin roles.
 * Usage: authorize("SUPER_ADMIN") or authorize("SUPER_ADMIN", "VOLUNTEER")
 */
const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.admin) {
      return res.status(401).json({ success: false, message: "Not authenticated" });
    }
    if (!allowedRoles.includes(req.admin.role)) {
      return res.status(403).json({ success: false, message: "Not authorized for this action" });
    }
    next();
  };
};

module.exports = { authorize };
