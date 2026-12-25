import Leave from "../models/Leave.js";
import Employee from "../models/Employee.js";
import Notification from "../models/Notification.js";

export const applyLeave = async (req, res) => {
  try {
    const employee = await Employee.findOne({ user: req.user._id });
    if (!employee) return res.status(404).json({ message: "Employee profile not found" });

    const leave = await Leave.create({
      employee: employee._id,
      leaveType: req.body.leaveType,
      startDate: req.body.startDate,
      endDate: req.body.endDate,
      reason: req.body.reason,
    });

    res.status(201).json(leave);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getLeaves = async (req, res) => {
  try {
    let filter = {};
    if (req.user.role === "employee") {
      const employee = await Employee.findOne({ user: req.user._id });
      filter.employee = employee?._id;
    }
    const leaves = await Leave.find(filter)
      .populate("employee", "name employeeId department")
      .sort({ createdAt: -1 });
    res.json(leaves);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateLeaveStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const leave = await Leave.findById(req.params.id).populate("employee");
    if (!leave) return res.status(404).json({ message: "Leave request not found" });

    leave.status = status;
    leave.approvedBy = req.user._id;
    await leave.save();

    await Notification.create({
      recipient: leave.employee.user,
      message: `Your ${leave.leaveType} leave request has been ${status}.`,
    });

    res.json(leave);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};