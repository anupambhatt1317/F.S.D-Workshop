import express from "express";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";
import { createPayroll, getPayrolls } from "../controllers/payrollController.js";

const router = express.Router();
router.use(protect);
router.post("/", authorizeRoles("admin"), createPayroll);
router.get("/", getPayrolls);
export default router;