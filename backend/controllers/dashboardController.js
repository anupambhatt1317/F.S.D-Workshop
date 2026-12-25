import Employee from "../models/Employee.js";
import Attendance from "../models/Attendance.js";
import Leave from "../models/Leave.js";
import Payroll from "../models/Payroll.js";

export const getDashboardStats = async (req, res) => {
  try {
    const today = new Date().toISOString().split("T")[0];

    const totalEmployees = await Employee.countDocuments({ status: "Active" });
    const presentToday = await Attendance.countDocuments({ date: today, status: "Present" });
    const pendingLeaves = await Leave.countDocuments({ status: "Pending" });

    const deptBreakdown = await Employee.aggregate([
      { $group: { _id: "$department", count: { $sum: 1 } } },
      {
        $lookup: {
          from: "departments",
          localField: "_id",
          foreignField: "_id",
          as: "deptInfo",
        },
      },
      { $unwind: { path: "$deptInfo", preserveNullAndEmptyArrays: true } },
      { $project: { department: "$deptInfo.name", count: 1, _id: 0 } },
    ]);

    const payrollSummary = await Payroll.aggregate([
      { $group: { _id: "$payPeriod", totalPayout: { $sum: "$netPay" } } },
    ]);

    res.json({
      totalEmployees,
      presentToday,
      absentToday: Math.max(totalEmployees - presentToday, 0),
      pendingLeaves,
      deptBreakdown,
      payrollSummary,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};