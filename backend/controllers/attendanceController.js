import Attendance from "../models/Attendance.js";
import Employee from "../models/Employee.js";

export const checkIn = async (req, res) => {
  try {
    const employee = await Employee.findOne({ user: req.user._id });
    if (!employee) return res.status(404).json({ message: "Employee profile not found" });

    const today = new Date().toISOString().split("T")[0];
    const alreadyCheckedIn = await Attendance.findOne({ employee: employee._id, date: today });
    if (alreadyCheckedIn) return res.status(400).json({ message: "Already checked in today" });

    const record = await Attendance.create({
      employee: employee._id,
      date: today,
      checkIn: new Date(),
      status: "Present",
    });

    res.status(201).json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const checkOut = async (req, res) => {
  try {
    const employee = await Employee.findOne({ user: req.user._id });
    if (!employee) return res.status(404).json({ message: "Employee profile not found" });

    const today = new Date().toISOString().split("T")[0];
    const record = await Attendance.findOne({ employee: employee._id, date: today });
    if (!record) return res.status(404).json({ message: "Check-in record not found for today" });
    if (record.checkOut) return res.status(400).json({ message: "Already checked out today" });

    record.checkOut = new Date();
    const diffMs = record.checkOut - record.checkIn;
    record.workingHours = Number((diffMs / (1000 * 60 * 60)).toFixed(2));
    await record.save();

    res.json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAttendanceHistory = async (req, res) => {
  try {
    let filter = {};
    if (req.user.role === "employee") {
      const employee = await Employee.findOne({ user: req.user._id });
      filter.employee = employee?._id;
    }
    const records = await Attendance.find(filter)
      .populate("employee", "name employeeId")
      .sort({ date: -1 });
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};