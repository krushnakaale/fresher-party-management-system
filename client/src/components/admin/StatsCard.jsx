import React from "react";

const StatsCard = ({ label, value, accent = "pink" }) => {
  const accentClass = {
    pink: "text-neon-pink",
    cyan: "text-neon-cyan",
    gold: "text-neon-gold",
  }[accent];

  return (
    <div className="bg-midnight-50 border border-white/10 rounded-2xl p-6">
      <p className="text-xs uppercase tracking-widest text-muted mb-2">{label}</p>
      <p className={`font-display text-3xl font-bold ${accentClass}`}>{value}</p>
    </div>
  );
};

export default StatsCard;
