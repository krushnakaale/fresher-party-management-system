import React, { useEffect, useState } from "react";
import api from "../../services/api";
import Loader from "../../components/common/Loader.jsx";

const statusColors = {
  PAID: "bg-emerald-400/15 text-emerald-300",
  CREATED: "bg-amber-400/15 text-amber-300",
  FAILED: "bg-red-400/15 text-red-300",
};

const Payments = () => {
  const [payments, setPayments] = useState(null);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const load = async () => {
      const { data } = await api.get("/admin/payments", { params: { limit: 50 } });
      setPayments(data.items);
      setTotal(data.total);
    };
    load();
  }, []);

  if (payments === null) return <Loader />;

  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-6">Payments ({total})</h1>
      <div className="overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-white/5 text-left text-muted uppercase text-xs tracking-wider">
              <th className="px-4 py-3">Student</th>
              <th className="px-4 py-3">Order ID</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Paid At</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p._id} className="border-t border-white/5 hover:bg-white/5">
                <td className="px-4 py-3 font-medium">
                  {p.registrationId?.fullName || "—"}
                  <p className="text-xs text-muted">{p.registrationId?.rollNumber}</p>
                </td>
                <td className="px-4 py-3 text-muted font-mono text-xs">{p.razorpayOrderId}</td>
                <td className="px-4 py-3 text-neon-gold">₹{p.amount}</td>
                <td className="px-4 py-3">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[p.status]}`}>
                    {p.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted">
                  {p.paidAt ? new Date(p.paidAt).toLocaleString() : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!payments.length && <p className="text-muted text-sm py-8 text-center">No payments yet.</p>}
      </div>
    </div>
  );
};

export default Payments;
