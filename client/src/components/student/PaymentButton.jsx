import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "../common/Button";

/** Dynamically loads the Razorpay Checkout script once. */
const loadRazorpayScript = () =>
  new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

const PaymentButton = ({ orderData }) => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { order, registration, form } = orderData;

  useEffect(() => {
    loadRazorpayScript();
  }, []);

  const handlePay = async () => {
    setLoading(true);
    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      toast.error("Could not load payment gateway. Check your connection.");
      setLoading(false);
      return;
    }

    const options = {
      key: order.keyId,
      amount: order.amount,
      currency: order.currency,
      name: "Fresher's Night",
      description: `Entry pass — ${registration.registrationId}`,
      order_id: order.id,
      prefill: {
        name: form.fullName,
        email: form.email,
        contact: form.mobile,
      },
      theme: { color: "#FF2E9A" },
      // Actual confirmation happens server-side via the Razorpay webhook,
      // never from this client-side callback — this handler only routes
      // the user to a status page that polls the real state.
      handler: function () {
        navigate(`/payment-success?rid=${registration.registrationId}`);
      },
      modal: {
        ondismiss: function () {
          setLoading(false);
        },
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.on("payment.failed", function () {
      navigate(`/payment-failed?rid=${registration.registrationId}`);
    });
    rzp.open();
    setLoading(false);
  };

  return (
    <div className="max-w-lg mx-auto bg-midnight-50 border border-white/10 rounded-3xl p-6 md:p-8 shadow-cyan text-center">
      <p className="font-display text-xs tracking-[0.3em] text-neon-cyan mb-2">STEP 2 OF 2</p>
      <h2 className="font-display text-2xl font-bold mb-2">Confirm & Pay</h2>
      <p className="text-muted text-sm mb-8">
        Registration ID: <span className="text-ink">{registration.registrationId}</span>
      </p>
      <div className="text-4xl font-display font-black text-neon-gold mb-8">
        ₹{order.amount / 100}
      </div>
      <Button onClick={handlePay} loading={loading} className="w-full">
        Pay Securely with Razorpay
      </Button>
      <p className="text-xs text-muted mt-4">
        Your pass and QR code will be emailed once payment is verified.
      </p>
    </div>
  );
};

export default PaymentButton;
