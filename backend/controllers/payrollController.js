import Payroll from "../models/Payroll.js";
import Employee from "../models/Employee.js";

export const createPayroll = async (req, res) => {
  try {
    const { employeeId, payPeriod, basicSalary, allowances = 0, deductions = 0 } = req.body;
    const netPay = Number(basicSalary) + Number(allowances) - Number(deductions);

    const payroll = await Payroll.create({
      employee: employeeId,
      payPeriod,
      basicSalary,
      allowances,
      deductions,
      netPay,
    });

    res.status(201).json(payroll);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getPayrolls = async (req, res) => {
  try {
    let filter = {};
    if (req.user.role === "employee") {
      const employee = await Employee.findOne({ user: req.user._id });
      filter.employee = employee?._id;
    }
    const records = await Payroll.find(filter)
      .populate("employee", "name employeeId designation")
      .sort({ createdAt: -1 });
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};