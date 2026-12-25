import express from "express";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";
import { getDepartments, createDepartment, updateDepartment } from "../controllers/departmentController.js";

const router = express.Router();
router.use(protect);
router.get("/", getDepartments);
router.post("/", authorizeRoles("admin"), createDepartment);
router.put("/:id", authorizeRoles("admin"), updateDepartment);
export default router;