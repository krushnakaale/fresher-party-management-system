import React from "react";

const Input = ({ label, error, className = "", ...props }) => {
  return (
    <label className="block">
      {label && (
        <span className="block text-xs uppercase tracking-widest text-muted mb-2 font-medium">
          {label}
        </span>
      )}
      <input
        className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-ink placeholder:text-muted/60 outline-none transition-colors focus:border-neon-cyan ${
          error ? "border-red-400" : "border-white/10"
        } ${className}`}
        {...props}
      />
      {error && <span className="text-red-400 text-xs mt-1 block">{error}</span>}
    </label>
  );
};

export default Input;
