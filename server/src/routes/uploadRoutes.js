import express from "express";
import { uploadImages } from "../controllers/uploadController.js";
import { authenticate, authorizeRoles } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

router.post("/", authenticate, authorizeRoles("admin", "editor"), upload.array("images", 8), uploadImages);

export default router;
