import { useEffect, useState } from "react";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Employees = () => {
  const { user } = useAuth();
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    employeeId: "",
    name: "",
    email: "",
    phone: "",
    designation: "",
    salary: "",
    role: "employee",
  });

  const fetchEmployees = async () => {
    const res = await API.get(`/employees?search=${search}`);
    setEmployees(res.data);
  };

  useEffect(() => {
    fetchEmployees();
  }, [search]);

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await API.post("/employees", { ...form, salary: Number(form.salary) });
      setForm({ employeeId: "", name: "", email: "", phone: "", designation: "", salary: "", role: "employee" });
      fetchEmployees();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to add employee");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this employee?")) return;
    await API.delete(`/employees/${id}`);
    fetchEmployees();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">Employees</h1>
        <input
          type="text"
          placeholder="Search name, email, ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm w-64 bg-white"
        />
      </div>

      {user?.role === "admin" && (
        <form onSubmit={handleAdd} className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 grid grid-cols-1 md:grid-cols-4 gap-3">
          <input required placeholder="EMP ID (e.g. EMP101)" value={form.employeeId} onChange={(e) => setForm({ ...form, employeeId: e.target.value })} className="border p-2 rounded-lg text-sm" />
          <input required placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border p-2 rounded-lg text-sm" />
          <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="border p-2 rounded-lg text-sm" />
          <input required placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="border p-2 rounded-lg text-sm" />
          <input required placeholder="Designation" value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value })} className="border p-2 rounded-lg text-sm" />
          <input required type="number" placeholder="Salary (₹)" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} className="border p-2 rounded-lg text-sm" />
          <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="border p-2 rounded-lg text-sm">
            <option value="employee">Employee</option>
            <option value="manager">Manager</option>
            <option value="admin">Admin</option>
          </select>
          <button type="submit" className="bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 py-2">
            + Add Employee
          </button>
        </form>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-600 border-b">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Designation</th>
              <th className="p-3">Salary</th>
              <th className="p-3">Status</th>
              {user?.role === "admin" && <th className="p-3">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp._id} className="border-b last:border-0 hover:bg-slate-50">
                <td className="p-3 font-medium">{emp.employeeId}</td>
                <td className="p-3">{emp.name}</td>
                <td className="p-3 text-slate-500">{emp.email}</td>
                <td className="p-3">{emp.designation}</td>
                <td className="p-3">₹{emp.salary?.toLocaleString("en-IN")}</td>
                <td className="p-3">
                  <span className="px-2 py-1 text-xs rounded-full bg-emerald-100 text-emerald-700">{emp.status}</span>
                </td>
                {user?.role === "admin" && (
                  <td className="p-3">
                    <button onClick={() => handleDelete(emp._id)} className="text-red-600 hover:underline text-xs">
                      Delete
                    </button>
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

export default Employees;