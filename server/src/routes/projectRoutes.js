import express from "express";
import {
  listProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject
} from "../controllers/projectController.js";
import { authenticate, authorizeRoles } from "../middleware/auth.js";

const router = express.Router();

router.get("/", listProjects);
router.get("/:slug", getProject);
router.post("/", authenticate, authorizeRoles("admin", "editor"), createProject);
router.put("/:id", authenticate, authorizeRoles("admin", "editor"), updateProject);
router.delete("/:id", authenticate, authorizeRoles("admin"), deleteProject);

export default router;
