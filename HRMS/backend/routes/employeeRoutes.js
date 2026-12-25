import express from "express";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";
import { getEmployees, createEmployee, updateEmployee, deleteEmployee } from "../controllers/employeeController.js";

const router = express.Router();
router.use(protect);
router.get("/", authorizeRoles("admin", "manager"), getEmployees);
router.post("/", authorizeRoles("admin"), createEmployee);
router.put("/:id", authorizeRoles("admin"), updateEmployee);
router.delete("/:id", authorizeRoles("admin"), deleteEmployee);
export default router;