const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const morgan = require("morgan");
const mongoSanitize = require("express-mongo-sanitize");

const { apiLimiter } = require("./middleware/rateLimiter");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const registrationRoutes = require("./routes/registrationRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const passRoutes = require("./routes/passRoutes");
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const verificationRoutes = require("./routes/verificationRoutes");

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true, // required so the HTTP-only auth cookie is sent
  })
);
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

// IMPORTANT: the Razorpay webhook needs the raw request body to verify the
// signature, so it must be mounted with express.raw() BEFORE the global
// express.json() parser touches the request.
app.use("/api/payments/webhook", express.raw({ type: "application/json" }));

app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());
app.use(mongoSanitize());

app.use("/api", apiLimiter);

app.get("/api/health", (req, res) => res.json({ success: true, status: "ok" }));

app.use("/api", registrationRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/pass", passRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api", verificationRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
