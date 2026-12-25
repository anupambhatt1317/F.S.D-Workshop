import { useEffect, useState } from "react";
import API from "../api/axios";

const Payroll = () => {
  const [payrolls, setPayrolls] = useState([]);

  useEffect(() => {
    API.get("/payroll")
      .then((res) => setPayrolls(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Payroll</h1>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-600 border-b">
            <tr>
              <th className="p-3">Employee</th>
              <th className="p-3">Period</th>
              <th className="p-3">Basic</th>
              <th className="p-3">Allowances</th>
              <th className="p-3">Deductions</th>
              <th className="p-3">Net Pay</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {payrolls.map((p) => (
              <tr key={p._id} className="border-b last:border-0">
                <td className="p-3">{p.employee?.name || "—"}</td>
                <td className="p-3">{p.payPeriod}</td>
                <td className="p-3">₹{p.basicSalary?.toLocaleString("en-IN")}</td>
                <td className="p-3">₹{p.allowances?.toLocaleString("en-IN")}</td>
                <td className="p-3">₹{p.deductions?.toLocaleString("en-IN")}</td>
                <td className="p-3 font-semibold">₹{p.netPay?.toLocaleString("en-IN")}</td>
                <td className="p-3">
                  <span className="px-2 py-1 text-xs rounded-full bg-emerald-100 text-emerald-700">{p.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Payroll;