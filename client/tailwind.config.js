/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        midnight: {
          DEFAULT: "#0F0A1F",
          50: "#1C1330",
          100: "#170F29",
        },
        neon: {
          pink: "#FF2E9A",
          cyan: "#31E6E0",
          gold: "#FFC857",
        },
        ink: "#F5F0FF",
        muted: "#B6ACD1",
      },
      fontFamily: {
        display: ["Unbounded", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(circle at 20% 20%, rgba(255,46,154,0.18), transparent 40%), radial-gradient(circle at 80% 0%, rgba(49,230,224,0.15), transparent 40%), radial-gradient(circle at 50% 100%, rgba(255,200,87,0.12), transparent 40%)",
      },
      boxShadow: {
        neon: "0 0 20px rgba(255,46,154,0.45)",
        cyan: "0 0 20px rgba(49,230,224,0.4)",
      },
    },
  },
  plugins: [],
};
