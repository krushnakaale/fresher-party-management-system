import React from "react";

const statusColors = {
  PAID: "bg-emerald-400/15 text-emerald-300",
  PENDING: "bg-amber-400/15 text-amber-300",
  FAILED: "bg-red-400/15 text-red-300",
};

const StudentTable = ({ students = [] }) => {
  if (!students.length) {
    return <p className="text-muted text-sm py-8 text-center">No students found.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-white/10">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-white/5 text-left text-muted uppercase text-xs tracking-wider">
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Roll No.</th>
            <th className="px-4 py-3">Department</th>
            <th className="px-4 py-3">Year</th>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s._id} className="border-t border-white/5 hover:bg-white/5">
              <td className="px-4 py-3 font-medium">{s.fullName}</td>
              <td className="px-4 py-3 text-muted">{s.rollNumber}</td>
              <td className="px-4 py-3 text-muted">{s.department}</td>
              <td className="px-4 py-3 text-muted">{s.year}</td>
              <td className="px-4 py-3 text-muted">{s.email}</td>
              <td className="px-4 py-3">
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[s.paymentStatus]}`}>
                  {s.paymentStatus}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;
