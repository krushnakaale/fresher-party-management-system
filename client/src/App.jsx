import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import AdminLayout from "./components/layout/AdminLayout.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";

import Home from "./pages/Home.jsx";
import Register from "./pages/Register.jsx";
import PaymentSuccess from "./pages/PaymentSuccess.jsx";
import PaymentFailed from "./pages/PaymentFailed.jsx";
import Pass from "./pages/Pass.jsx";
import NotFound from "./pages/NotFound.jsx";

import AdminLogin from "./pages/admin/Login.jsx";
import Dashboard from "./pages/admin/Dashboard.jsx";
import Students from "./pages/admin/Students.jsx";
import Payments from "./pages/admin/Payments.jsx";
import Scanner from "./pages/admin/Scanner.jsx";
import EntryLogs from "./pages/admin/EntryLogs.jsx";

// Wraps public student-facing pages with the site Navbar/Footer.
const PublicLayout = ({ children }) => (
  <div className="min-h-screen flex flex-col">
    <Navbar />
    <main className="flex-1">{children}</main>
    <Footer />
  </div>
);

function App() {
  return (
    <Routes>
      {/* Student-facing */}
      <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
      <Route path="/register" element={<PublicLayout><Register /></PublicLayout>} />
      <Route path="/payment-success" element={<PublicLayout><PaymentSuccess /></PublicLayout>} />
      <Route path="/payment-failed" element={<PublicLayout><PaymentFailed /></PublicLayout>} />
      <Route path="/pass/:token" element={<PublicLayout><Pass /></PublicLayout>} />

      {/* Admin */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute>
            <AdminLayout><Dashboard /></AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/students"
        element={
          <ProtectedRoute roles={["SUPER_ADMIN"]}>
            <AdminLayout><Students /></AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/payments"
        element={
          <ProtectedRoute roles={["SUPER_ADMIN"]}>
            <AdminLayout><Payments /></AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/scanner"
        element={
          <ProtectedRoute>
            <AdminLayout><Scanner /></AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/entries"
        element={
          <ProtectedRoute>
            <AdminLayout><EntryLogs /></AdminLayout>
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<PublicLayout><NotFound /></PublicLayout>} />
    </Routes>
  );
}

export default App;
