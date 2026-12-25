import { useEffect, useState } from "react";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { Users, UserCheck, UserX, CalendarClock } from "lucide-react";

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (user?.role === "admin" || user?.role === "manager") {
      API.get("/dashboard/stats")
        .then((res) => setStats(res.data))
        .catch((err) => console.error(err));
    }
  }, [user]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Welcome, {user?.name}</h1>
        <p className="text-sm text-slate-500 capitalize">Role: {user?.role}</p>
      </div>

      {user?.role === "employee" ? (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h2 className="text-lg font-semibold text-slate-800 mb-2">Quick Overview</h2>
          <p className="text-slate-600 text-sm">
            Use the sidebar to check in/out for attendance, apply for leave, and view your payroll slips.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="Total Employees" value={stats?.totalEmployees ?? 0} icon={<Users />} color="bg-blue-500" />
            <StatCard title="Present Today" value={stats?.presentToday ?? 0} icon={<UserCheck />} color="bg-emerald-500" />
            <StatCard title="Absent Today" value={stats?.absentToday ?? 0} icon={<UserX />} color="bg-rose-500" />
            <StatCard title="Pending Leaves" value={stats?.pendingLeaves ?? 0} icon={<CalendarClock />} color="bg-amber-500" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <h2 className="text-lg font-semibold text-slate-800 mb-4">Department Breakdown</h2>
              <div className="space-y-2">
                {stats?.deptBreakdown?.length ? (
                  stats.deptBreakdown.map((d, idx) => (
                    <div key={idx} className="flex justify-between items-center py-2 border-b last:border-0">
                      <span className="text-slate-700">{d.department || "Unassigned"}</span>
                      <span className="font-semibold text-slate-900">{d.count}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-400">No department data yet.</p>
                )}
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <h2 className="text-lg font-semibold text-slate-800 mb-4">Payroll Summary</h2>
              <div className="space-y-2">
                {stats?.payrollSummary?.length ? (
                  stats.payrollSummary.map((p, idx) => (
                    <div key={idx} className="flex justify-between items-center py-2 border-b last:border-0">
                      <span className="text-slate-700">{p._id}</span>
                      <span className="font-semibold text-slate-900">₹{p.totalPayout.toLocaleString("en-IN")}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-400">No payroll records yet.</p>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const StatCard = ({ title, value, icon, color }) => (
  <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex items-center justify-between">
    <div>
      <p className="text-sm text-slate-500">{title}</p>
      <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
    </div>
    <div className={`${color} text-white p-3 rounded-lg`}>{icon}</div>
  </div>
);

export default Dashboard;