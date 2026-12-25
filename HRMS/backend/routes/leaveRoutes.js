import express from "express";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";
import { applyLeave, getLeaves, updateLeaveStatus } from "../controllers/leaveController.js";

const router = express.Router();
router.use(protect);
router.post("/", applyLeave);
router.get("/", getLeaves);
router.put("/:id/status", authorizeRoles("admin", "manager"), updateLeaveStatus);
export default router;