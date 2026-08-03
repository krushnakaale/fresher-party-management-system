import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Event" },
  { to: "/register", label: "Register" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `relative font-display text-sm tracking-wide transition-colors ${
      isActive ? "text-neon-pink" : "text-ink/80 hover:text-ink"
    }`;

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-midnight/70 border-b border-white/10">
      <nav className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold">
          <span className="h-2.5 w-2.5 rounded-full bg-neon-pink shadow-neon" />
          Fresher&apos;s Night
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass} end={l.to === "/"}>
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/register"
            className="px-5 py-2 rounded-full bg-neon-pink text-white font-display text-sm hover:shadow-neon transition-shadow"
          >
            Get Pass
          </Link>
        </div>

        <button
          className="md:hidden text-ink"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            {open ? (
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M3 6h18M3 12h18M3 18h18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-midnight px-5 pb-4 flex flex-col gap-4">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={linkClass}
              end={l.to === "/"}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/register"
            onClick={() => setOpen(false)}
            className="mt-1 text-center px-5 py-2 rounded-full bg-neon-pink text-white font-display text-sm"
          >
            Get Pass
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
