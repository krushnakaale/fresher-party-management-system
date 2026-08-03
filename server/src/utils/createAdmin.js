/**
 * One-time seed script to create the first SUPER_ADMIN account.
 * Run with: npm run seed:admin
 * Reads credentials from env vars so nothing sensitive is hardcoded:
 *   SEED_ADMIN_NAME, SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD
 */
require("dotenv").config();
const argon2 = require("argon2");
const connectDB = require("../config/db");
const Admin = require("../models/Admin");

(async () => {
  const name = process.env.SEED_ADMIN_NAME || "Super Admin";
  const email = process.env.SEED_ADMIN_EMAIL;
  const password = process.env.SEED_ADMIN_PASSWORD;

  if (!email || !password) {
    console.error(
      "❌ Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD env vars before running this script."
    );
    process.exit(1);
  }

  await connectDB();

  const existing = await Admin.findOne({ email: email.toLowerCase() });
  if (existing) {
    console.log("⚠️  Admin with this email already exists. Skipping.");
    process.exit(0);
  }

  const passwordHash = await argon2.hash(password);
  await Admin.create({
    name,
    email: email.toLowerCase(),
    passwordHash,
    role: "SUPER_ADMIN",
    isActive: true,
  });

  console.log(`✅ Super admin created: ${email}`);
  process.exit(0);
})();
