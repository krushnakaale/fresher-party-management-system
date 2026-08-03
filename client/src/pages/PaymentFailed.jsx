import React from "react";
import { useSearchParams, Link } from "react-router-dom";

const PaymentFailed = () => {
  const [params] = useSearchParams();
  const rid = params.get("rid");

  return (
    <section className="max-w-lg mx-auto px-5 py-24 text-center">
      <div className="bg-midnight-50 border border-red-400/30 rounded-3xl p-8">
        <p className="text-4xl mb-4">😕</p>
        <h1 className="font-display text-2xl font-bold mb-2">Payment didn&apos;t go through</h1>
        <p className="text-muted text-sm mb-1">
          No amount was deducted for a failed transaction.
        </p>
        {rid && <p className="text-xs text-muted mb-6">Registration ID: {rid}</p>}
        <Link
          to="/register"
          className="inline-block mt-4 px-6 py-3 rounded-full bg-neon-pink text-white font-display text-sm hover:shadow-neon"
        >
          Try Again
        </Link>
      </div>
    </section>
  );
};

export default PaymentFailed;
