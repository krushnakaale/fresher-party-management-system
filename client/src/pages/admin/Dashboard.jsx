import React, { useEffect, useState } from "react";
import api from "../../services/api";
import StatsCard from "../../components/admin/StatsCard.jsx";
import Loader from "../../components/common/Loader.jsx";

const Dashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const load = async () => {
      const { data } = await api.get("/admin/dashboard");
      setStats(data.stats);
    };
    load();
  }, []);

  if (!stats) return <Loader label="Loading dashboard..." />;

  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatsCard label="Total Students" value={stats.totalStudents} accent="cyan" />
        <StatsCard label="Paid Students" value={stats.paidStudents} accent="gold" />
        <StatsCard label="Pending Payments" value={stats.pendingPayments} accent="pink" />
        <StatsCard label="Entry Completed" value={stats.entryCompleted} accent="cyan" />
        <StatsCard label="Entry Pending" value={stats.entryPending} accent="gold" />
      </div>
    </div>
  );
};

export default Dashboard;
