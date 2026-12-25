import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { checkIn, checkOut, getAttendanceHistory } from "../controllers/attendanceController.js";

const router = express.Router();
router.use(protect);
router.post("/checkin", checkIn);
router.post("/checkout", checkOut);
router.get("/", getAttendanceHistory);
export default router;