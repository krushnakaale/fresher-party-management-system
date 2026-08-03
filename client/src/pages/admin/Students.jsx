import React, { useEffect, useState } from "react";
import api from "../../services/api";
import StudentTable from "../../components/admin/StudentTable.jsx";
import Input from "../../components/common/Input.jsx";
import Loader from "../../components/common/Loader.jsx";

const Students = () => {
  const [students, setStudents] = useState(null);
  const [search, setSearch] = useState("");
  const [total, setTotal] = useState(0);

  const load = async (q = "") => {
    const { data } = await api.get("/admin/registrations", { params: { search: q, limit: 50 } });
    setStudents(data.items);
    setTotal(data.total);
  };

  useEffect(() => {
    load();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    load(search);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="font-display text-2xl font-bold">Students ({total})</h1>
        <form onSubmit={handleSearch} className="flex gap-2 w-full sm:w-auto">
          <Input
            placeholder="Search name, roll no, email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="!py-2.5"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-neon-pink text-white font-display text-sm whitespace-nowrap"
          >
            Search
          </button>
        </form>
      </div>

      {students === null ? <Loader /> : <StudentTable students={students} />}
    </div>
  );
};

export default Students;
