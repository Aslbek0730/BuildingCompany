import express from "express";
import { createAdmin, listAdmins, login, logout, me } from "../controllers/authController.js";
import { authenticate, authorizeRoles } from "../middleware/auth.js";

const router = express.Router();

router.post("/login", login);
router.post("/logout", logout);
router.get("/me", authenticate, me);
router.post("/admins", authenticate, authorizeRoles("admin"), createAdmin);
router.get("/admins", authenticate, authorizeRoles("admin"), listAdmins);

export default router;
