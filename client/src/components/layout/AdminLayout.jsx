import React from "react";
import Sidebar from "../admin/Sidebar.jsx";

const AdminLayout = ({ children }) => (
  <div className="min-h-screen flex flex-col md:flex-row">
    <Sidebar />
    <main className="flex-1 p-5 md:p-8">{children}</main>
  </div>
);

export default AdminLayout;
