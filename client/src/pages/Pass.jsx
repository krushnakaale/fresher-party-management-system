import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import Loader from "../components/common/Loader.jsx";

const Pass = () => {
  const { token } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get(`/pass/${token}`);
        setData(data);
      } catch (err) {
        setError(err.message || "Pass not found");
      }
    };
    load();
  }, [token]);

  if (error) {
    return (
      <section className="max-w-md mx-auto px-5 py-24 text-center">
        <p className="font-display text-xl font-bold mb-2">Pass not found</p>
        <p className="text-muted text-sm">{error}</p>
      </section>
    );
  }

  if (!data) return <Loader label="Loading your pass..." />;

  const used = data.pass.entryStatus === "USED";

  return (
    <section className="max-w-md mx-auto px-5 py-16 md:py-24">
      <div className="ticket-stub bg-midnight-50 border border-white/10 rounded-3xl p-8 shadow-neon text-center">
        <p className="font-display text-xs tracking-[0.3em] text-muted mb-2">DIGITAL ENTRY PASS</p>
        <h1 className="font-display text-2xl font-bold mb-1">{data.registration.fullName}</h1>
        <p className="text-muted text-sm mb-6">
          {data.registration.department} · {data.registration.year}
        </p>

        <div className="bg-white p-4 rounded-2xl inline-block mb-6">
          {/* QR image is emailed separately with the raw token; this page
              shows pass status only so a lost link can't be used to
              regenerate the scannable code without the original token. */}
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(token)}`}
            alt="QR entry code"
            width={200}
            height={200}
          />
        </div>

        <p className="font-display text-sm text-neon-gold mb-1">Pass ID: {data.pass.passId}</p>

        <div
          className={`mt-4 inline-block px-4 py-2 rounded-full text-xs font-medium ${
            used ? "bg-amber-400/15 text-amber-300" : "bg-emerald-400/15 text-emerald-300"
          }`}
        >
          {used ? "Already used for entry" : "Valid — not yet used"}
        </div>
      </div>
    </section>
  );
};

export default Pass;
