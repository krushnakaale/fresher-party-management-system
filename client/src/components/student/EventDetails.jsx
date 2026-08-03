import React from "react";
import { Link } from "react-router-dom";

const highlights = [
  { label: "Live DJ", note: "Two-deck set till midnight" },
  { label: "Themed Décor", note: "Neon-lit dance floor" },
  { label: "Food Stalls", note: "Snacks & mocktails included" },
  { label: "Prizes", note: "Best dressed & dance-off" },
];

const EventDetails = () => {
  return (
    <section className="max-w-6xl mx-auto px-5 md:px-8 pt-16 md:pt-24 pb-10">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="font-display text-xs tracking-[0.3em] text-neon-cyan mb-4">
            FIRST YEAR WELCOME BASH
          </p>
          <h1 className="font-display text-4xl md:text-6xl font-black leading-[1.05] mb-6">
            Fresher&apos;s <span className="text-neon-pink">Night</span> 2026
          </h1>
          <p className="text-muted text-base md:text-lg mb-8 max-w-md">
            One night, one campus, every fresher. Grab your entry pass and
            step onto the floor — your college ID becomes a party ticket.
          </p>
          <div className="flex flex-wrap gap-3 mb-10">
            <Link
              to="/register"
              className="px-7 py-3.5 rounded-full bg-neon-pink text-white font-display text-sm hover:shadow-neon transition-shadow"
            >
              Get Your Pass — ₹300
            </Link>
            <a
              href="#details"
              className="px-7 py-3.5 rounded-full border border-white/15 font-display text-sm hover:border-neon-cyan hover:text-neon-cyan transition-colors"
            >
              Event Details
            </a>
          </div>

          <div id="details" className="grid grid-cols-2 gap-4">
            {highlights.map((h) => (
              <div
                key={h.label}
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3"
              >
                <p className="font-display text-sm text-neon-gold">{h.label}</p>
                <p className="text-xs text-muted mt-1">{h.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="ticket-stub mx-auto max-w-sm bg-midnight-50 border border-white/10 rounded-3xl p-8 shadow-neon">
            <p className="font-display text-xs tracking-[0.3em] text-muted mb-2">
              ENTRY PASS
            </p>
            <h3 className="font-display text-2xl font-bold mb-6">Fresher&apos;s Night</h3>
            <div className="flex items-center justify-between text-sm text-muted mb-1">
              <span>Venue</span>
              <span className="text-ink">College Ground</span>
            </div>
            <div className="flex items-center justify-between text-sm text-muted mb-1">
              <span>Time</span>
              <span className="text-ink">6:00 PM onward</span>
            </div>
            <div className="flex items-center justify-between text-sm text-muted mb-6">
              <span>Price</span>
              <span className="text-neon-gold">₹300 / student</span>
            </div>
            <div className="border-t border-dashed border-white/20 pt-4 flex items-center justify-between">
              <span className="text-xs text-muted">Scan on entry</span>
              <div className="h-14 w-14 rounded-lg bg-white/10 grid place-items-center">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="7" height="7" stroke="#31E6E0" strokeWidth="1.5" />
                  <rect x="14" y="3" width="7" height="7" stroke="#31E6E0" strokeWidth="1.5" />
                  <rect x="3" y="14" width="7" height="7" stroke="#31E6E0" strokeWidth="1.5" />
                  <path d="M14 14h3v3h-3zM19 14h2v2h-2zM14 19h2v2h-2zM19 19h2v2h-2z" fill="#31E6E0" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventDetails;
