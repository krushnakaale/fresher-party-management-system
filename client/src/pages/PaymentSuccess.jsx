import React, { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/common/Loader.jsx";

/**
 * The click handler from Razorpay checkout only tells us the popup
 * finished — the actual source of truth is the webhook-driven status on
 * the server, so this page polls it before declaring success.
 */
const PaymentSuccess = () => {
  const [params] = useSearchParams();
  const rid = params.get("rid");
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    if (!rid) return;
    let attempts = 0;
    let timer;

    const poll = async () => {
      attempts += 1;
      try {
        const { data } = await api.get(`/registrations/${rid}/status`);
        if (data.status === "PAID") {
          setStatus("paid");
          return;
        }
        if (data.status === "FAILED") {
          setStatus("failed");
          return;
        }
      } catch {
        /* keep polling */
      }
      if (attempts < 12) {
        timer = setTimeout(poll, 2500);
      } else {
        setStatus("pending");
      }
    };

    poll();
    return () => clearTimeout(timer);
  }, [rid]);

  return (
    <section className="max-w-lg mx-auto px-5 py-24 text-center">
      {status === "checking" && <Loader label="Confirming your payment..." />}

      {status === "paid" && (
        <div className="bg-midnight-50 border border-emerald-400/30 rounded-3xl p-8">
          <p className="text-4xl mb-4">🎉</p>
          <h1 className="font-display text-2xl font-bold mb-2">You&apos;re in!</h1>
          <p className="text-muted mb-2">
            Your payment is confirmed and your pass has been emailed to you.
          </p>
          <p className="text-xs text-muted">Registration ID: {rid}</p>
          <Link to="/" className="inline-block mt-6 text-neon-cyan text-sm">
            Back to home
          </Link>
        </div>
      )}

      {status === "pending" && (
        <div className="bg-midnight-50 border border-amber-400/30 rounded-3xl p-8">
          <h1 className="font-display text-xl font-bold mb-2">Still confirming...</h1>
          <p className="text-muted text-sm">
            Your payment is being verified. This can take a minute — check your
            email shortly for your pass.
          </p>
        </div>
      )}

      {status === "failed" && (
        <div className="bg-midnight-50 border border-red-400/30 rounded-3xl p-8">
          <h1 className="font-display text-xl font-bold mb-2">Payment failed</h1>
          <p className="text-muted text-sm mb-6">Please try registering again.</p>
          <Link
            to="/register"
            className="inline-block px-6 py-3 rounded-full bg-neon-pink text-white font-display text-sm"
          >
            Try Again
          </Link>
        </div>
      )}
    </section>
  );
};

export default PaymentSuccess;
