import express from "express";
import {
  listServices,
  getService,
  createService,
  updateService,
  deleteService
} from "../controllers/serviceController.js";
import { authenticate, authorizeRoles } from "../middleware/auth.js";

const router = express.Router();

router.get("/", listServices);
router.get("/:slug", getService);
router.post("/", authenticate, authorizeRoles("admin", "editor"), createService);
router.put("/:id", authenticate, authorizeRoles("admin", "editor"), updateService);
router.delete("/:id", authenticate, authorizeRoles("admin"), deleteService);

export default router;
