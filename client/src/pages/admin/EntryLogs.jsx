import React, { useEffect, useState } from "react";
import api from "../../services/api";
import Loader from "../../components/common/Loader.jsx";

const resultColors = {
  SUCCESS: "bg-emerald-400/15 text-emerald-300",
  ALREADY_USED: "bg-amber-400/15 text-amber-300",
  INVALID: "bg-red-400/15 text-red-300",
  PAYMENT_PENDING: "bg-red-400/15 text-red-300",
};

const EntryLogs = () => {
  const [logs, setLogs] = useState(null);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const load = async () => {
      const { data } = await api.get("/admin/entries", { params: { limit: 50 } });
      setLogs(data.items);
      setTotal(data.total);
    };
    load();
  }, []);

  if (logs === null) return <Loader />;

  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-6">Entry Logs ({total})</h1>
      <div className="overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-white/5 text-left text-muted uppercase text-xs tracking-wider">
              <th className="px-4 py-3">Student</th>
              <th className="px-4 py-3">Result</th>
              <th className="px-4 py-3">Verified By</th>
              <th className="px-4 py-3">Time</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((l) => (
              <tr key={l._id} className="border-t border-white/5 hover:bg-white/5">
                <td className="px-4 py-3 font-medium">
                  {l.registrationId?.fullName || "Unknown"}
                  {l.registrationId && (
                    <p className="text-xs text-muted">
                      {l.registrationId.department} · {l.registrationId.year}
                    </p>
                  )}
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${resultColors[l.result]}`}>
                    {l.result.replace("_", " ")}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted">{l.verifiedBy?.name || "—"}</td>
                <td className="px-4 py-3 text-muted">{new Date(l.timestamp).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!logs.length && <p className="text-muted text-sm py-8 text-center">No entries scanned yet.</p>}
      </div>
    </div>
  );
};

export default EntryLogs;
