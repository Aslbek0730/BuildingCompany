import express from "express";
import authRoutes from "./authRoutes.js";
import serviceRoutes from "./serviceRoutes.js";
import projectRoutes from "./projectRoutes.js";
import blogRoutes from "./blogRoutes.js";
import contactRoutes from "./contactRoutes.js";
import calculatorRoutes from "./calculatorRoutes.js";
import uploadRoutes from "./uploadRoutes.js";

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/services", serviceRoutes);
router.use("/projects", projectRoutes);
router.use("/blog", blogRoutes);
router.use("/contact", contactRoutes);
router.use("/calculator", calculatorRoutes);
router.use("/uploads", uploadRoutes);

export default router;
