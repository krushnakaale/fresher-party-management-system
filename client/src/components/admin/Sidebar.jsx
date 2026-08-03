import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

const links = [
  { to: "/admin/dashboard", label: "Dashboard", roles: ["SUPER_ADMIN", "VOLUNTEER"] },
  { to: "/admin/students", label: "Students", roles: ["SUPER_ADMIN"] },
  { to: "/admin/payments", label: "Payments", roles: ["SUPER_ADMIN"] },
  { to: "/admin/scanner", label: "QR Scanner", roles: ["SUPER_ADMIN", "VOLUNTEER"] },
  { to: "/admin/entries", label: "Entry Logs", roles: ["SUPER_ADMIN", "VOLUNTEER"] },
];

const Sidebar = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login");
  };

  return (
    <aside className="w-full md:w-64 md:min-h-screen bg-midnight-50 border-r border-white/10 flex md:flex-col">
      <div className="p-6 hidden md:block">
        <p className="font-display text-lg font-bold">
          <span className="text-neon-pink">●</span> Admin Panel
        </p>
        <p className="text-xs text-muted mt-1">{admin?.name} · {admin?.role}</p>
      </div>

      <nav className="flex md:flex-col gap-1 p-3 md:p-3 overflow-x-auto md:overflow-visible flex-1">
        {links
          .filter((l) => l.roles.includes(admin?.role))
          .map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `whitespace-nowrap px-4 py-2.5 rounded-xl text-sm font-display transition-colors ${
                  isActive
                    ? "bg-neon-pink/15 text-neon-pink"
                    : "text-muted hover:text-ink hover:bg-white/5"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
      </nav>

      <div className="p-3 md:p-6">
        <button
          onClick={handleLogout}
          className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-display text-muted hover:text-neon-pink hover:bg-white/5 transition-colors"
        >
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
