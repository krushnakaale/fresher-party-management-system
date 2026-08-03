import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <section className="max-w-lg mx-auto px-5 py-32 text-center">
    <p className="font-display text-6xl font-black text-neon-pink mb-4">404</p>
    <h1 className="font-display text-xl font-bold mb-2">Page not found</h1>
    <p className="text-muted text-sm mb-8">The page you&apos;re looking for doesn&apos;t exist.</p>
    <Link to="/" className="px-6 py-3 rounded-full bg-neon-pink text-white font-display text-sm">
      Back to Home
    </Link>
  </section>
);

export default NotFound;
