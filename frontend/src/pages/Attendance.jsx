import { useEffect, useState } from "react";
import API from "../api/axios";

const Attendance = () => {
  const [records, setRecords] = useState([]);
  const [msg, setMsg] = useState("");

  const fetchAttendance = async () => {
    const res = await API.get("/attendance");
    setRecords(res.data);
  };

  useEffect(() => {
    fetchAttendance();
  }, []);

  const handleAction = async (type) => {
    setMsg("");
    try {
      await API.post(`/attendance/${type}`);
      setMsg(type === "checkin" ? "Checked in successfully!" : "Checked out successfully!");
      fetchAttendance();
    } catch (err) {
      setMsg(err.response?.data?.message || "Action failed");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">Attendance</h1>
        <div className="flex gap-3">
          <button onClick={() => handleAction("checkin")} className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700">
            Check In
          </button>
          <button onClick={() => handleAction("checkout")} className="bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-700">
            Check Out
          </button>
        </div>
      </div>

      {msg && <p className="text-sm text-blue-600 font-medium">{msg}</p>}

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-600 border-b">
            <tr>
              <th className="p-3">Employee</th>
              <th className="p-3">Date</th>
              <th className="p-3">Check In</th>
              <th className="p-3">Check Out</th>
              <th className="p-3">Hours</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r) => (
              <tr key={r._id} className="border-b last:border-0">
                <td className="p-3">{r.employee?.name || "—"}</td>
                <td className="p-3">{r.date}</td>
                <td className="p-3">{new Date(r.checkIn).toLocaleTimeString()}</td>
                <td className="p-3">{r.checkOut ? new Date(r.checkOut).toLocaleTimeString() : "—"}</td>
                <td className="p-3">{r.workingHours || 0} hrs</td>
                <td className="p-3">
                  <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-700">{r.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Attendance;