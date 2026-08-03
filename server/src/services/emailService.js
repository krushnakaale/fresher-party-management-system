const nodemailer = require("nodemailer");

let transporter = null;
const getTransporter = () => {
  if (transporter) return transporter;
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
  return transporter;
};

/**
 * Sends the digital pass to the student's email.
 * Returns { success, error } — callers should record this in Pass.emailStatus
 * rather than throwing, so a notification failure never rolls back a payment.
 */
const sendPassEmail = async ({ to, fullName, passId, eventName, qrDataUrl, passUrl }) => {
  try {
    const cid = "qrcode";
    await getTransporter().sendMail({
      from: process.env.SMTP_FROM,
      to,
      subject: `Your ${eventName} Pass — ${passId}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto;">
          <h2 style="color:#7C3AED;">${eventName}</h2>
          <p>Hi ${fullName},</p>
          <p>Your registration is confirmed! Your digital entry pass is below.</p>
          <p><strong>Pass ID:</strong> ${passId}</p>
          <img src="cid:${cid}" alt="QR Pass" style="width:220px;height:220px;" />
          <p>Show this QR code (or the link below) at the entry gate.</p>
          <p><a href="${passUrl}">${passUrl}</a></p>
          <p style="color:#888;font-size:12px;">Keep this pass private — it is valid for one entry only.</p>
        </div>
      `,
      attachments: [
        {
          filename: "pass-qr.png",
          content: qrDataUrl.split("base64,")[1],
          encoding: "base64",
          cid,
        },
      ],
    });
    return { success: true };
  } catch (error) {
    console.error("Email send failed:", error.message);
    return { success: false, error: error.message };
  }
};

module.exports = { sendPassEmail };
