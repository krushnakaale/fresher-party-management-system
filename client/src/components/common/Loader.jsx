import React from "react";

const Loader = ({ label = "Loading..." }) => (
  <div className="flex flex-col items-center justify-center gap-3 py-16 text-muted">
    <div className="h-10 w-10 rounded-full border-2 border-neon-pink border-t-transparent animate-spin" />
    <p className="font-body text-sm">{label}</p>
  </div>
);

export default Loader;
