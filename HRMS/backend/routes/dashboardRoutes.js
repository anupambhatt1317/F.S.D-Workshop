import express from "express";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";
import { getDashboardStats } from "../controllers/dashboardController.js";

const router = express.Router();
router.get("/stats", protect, authorizeRoles("admin", "manager"), getDashboardStats);
export default router;