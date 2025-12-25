import express from "express";
import {
  estimate,
  listCalculatorRequests,
  updateCalculatorStatus,
  getPricing,
  updatePricing
} from "../controllers/calculatorController.js";
import { authenticate, authorizeRoles } from "../middleware/auth.js";

const router = express.Router();

router.post("/estimate", estimate);
router.get("/requests", authenticate, authorizeRoles("admin", "editor"), listCalculatorRequests);
router.put("/requests/:id", authenticate, authorizeRoles("admin", "editor"), updateCalculatorStatus);
router.get("/pricing", authenticate, authorizeRoles("admin", "editor"), getPricing);
router.put("/pricing", authenticate, authorizeRoles("admin", "editor"), updatePricing);

export default router;
