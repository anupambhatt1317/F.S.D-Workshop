import { useEffect, useState } from "react";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Leaves = () => {
  const { user } = useAuth();
  const [leaves, setLeaves] = useState([]);
  const [form, setForm] = useState({ leaveType: "Casual", startDate: "", endDate: "", reason: "" });

  const fetchLeaves = async () => {
    const res = await API.get("/leaves");
    setLeaves(res.data);
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const handleApply = async (e) => {
    e.preventDefault();
    try {
      await API.post("/leaves", form);
      setForm({ leaveType: "Casual", startDate: "", endDate: "", reason: "" });
      fetchLeaves();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to apply leave");
    }
  };

  const handleStatus = async (id, status) => {
    await API.put(`/leaves/${id}/status`, { status });
    fetchLeaves();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Leave Management</h1>

      <form onSubmit={handleApply} className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 grid grid-cols-1 md:grid-cols-5 gap-3">
        <select value={form.leaveType} onChange={(e) => setForm({ ...form, leaveType: e.target.value })} className="border p-2 rounded-lg text-sm">
          <option value="Casual">Casual</option>
          <option value="Sick">Sick</option>
          <option value="Earned">Earned</option>
        </select>
        <input required type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} className="border p-2 rounded-lg text-sm" />
        <input required type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} className="border p-2 rounded-lg text-sm" />
        <input required placeholder="Reason" value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} className="border p-2 rounded-lg text-sm" />
        <button type="submit" className="bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 py-2">
          Apply Leave
        </button>
      </form>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-600 border-b">
            <tr>
              <th className="p-3">Employee</th>
              <th className="p-3">Type</th>
              <th className="p-3">Dates</th>
              <th className="p-3">Reason</th>
              <th className="p-3">Status</th>
              {(user?.role === "admin" || user?.role === "manager") && <th className="p-3">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {leaves.map((l) => (
              <tr key={l._id} className="border-b last:border-0">
                <td className="p-3">{l.employee?.name || "—"}</td>
                <td className="p-3">{l.leaveType}</td>
                <td className="p-3">
                  {new Date(l.startDate).toLocaleDateString()} – {new Date(l.endDate).toLocaleDateString()}
                </td>
                <td className="p-3">{l.reason}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    l.status === "Approved" ? "bg-emerald-100 text-emerald-700" :
                    l.status === "Rejected" ? "bg-rose-100 text-rose-700" :
                    "bg-amber-100 text-amber-700"
                  }`}>
                    {l.status}
                  </span>
                </td>
                {(user?.role === "admin" || user?.role === "manager") && l.status === "Pending" && (
                  <td className="p-3 space-x-2">
                    <button onClick={() => handleStatus(l._id, "Approved")} className="text-emerald-600 hover:underline text-xs">Approve</button>
                    <button onClick={() => handleStatus(l._id, "Rejected")} className="text-rose-600 hover:underline text-xs">Reject</button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Leaves;