const https = require("https");

/**
 * Sends the pass link via WhatsApp Cloud API (or a compatible provider).
 * Never throws — returns { success, error } so a failure here never
 * blocks or reverses an already-confirmed payment.
 */
const sendPassWhatsApp = async ({ mobile, fullName, passId, passUrl }) => {
  try {
    if (!process.env.WHATSAPP_API_URL || !process.env.WHATSAPP_API_TOKEN) {
      return { success: false, error: "WhatsApp not configured" };
    }

    const payload = JSON.stringify({
      messaging_product: "whatsapp",
      to: `91${mobile}`,
      type: "text",
      text: {
        body: `Hi ${fullName}, your pass (${passId}) is confirmed!\nShow this link at entry: ${passUrl}`,
      },
    });

    const url = new URL(process.env.WHATSAPP_API_URL);

    await new Promise((resolve, reject) => {
      const req = https.request(
        {
          hostname: url.hostname,
          path: url.pathname + url.search,
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.WHATSAPP_API_TOKEN}`,
            "Content-Length": Buffer.byteLength(payload),
          },
        },
        (res) => {
          if (res.statusCode >= 200 && res.statusCode < 300) resolve();
          else reject(new Error(`WhatsApp API responded ${res.statusCode}`));
        }
      );
      req.on("error", reject);
      req.write(payload);
      req.end();
    });

    return { success: true };
  } catch (error) {
    console.error("WhatsApp send failed:", error.message);
    return { success: false, error: error.message };
  }
};

module.exports = { sendPassWhatsApp };
