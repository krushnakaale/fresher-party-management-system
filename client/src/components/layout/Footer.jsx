import React from "react";

const Footer = () => (
  <footer className="border-t border-white/10 mt-24">
    <div className="max-w-6xl mx-auto px-5 md:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted">
      <p>© {new Date().getFullYear()} Fresher&apos;s Night. All rights reserved.</p>
      <p className="flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan" />
        Passes are secured with one-time encrypted QR entry.
      </p>
    </div>
  </footer>
);

export default Footer;
