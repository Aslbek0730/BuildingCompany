import express from "express";
import {
  listBlog,
  getBlog,
  createBlog,
  updateBlog,
  deleteBlog
} from "../controllers/blogController.js";
import { authenticate, authorizeRoles } from "../middleware/auth.js";

const router = express.Router();

router.get("/", listBlog);
router.get("/:slug", getBlog);
router.post("/", authenticate, authorizeRoles("admin", "editor"), createBlog);
router.put("/:id", authenticate, authorizeRoles("admin", "editor"), updateBlog);
router.delete("/:id", authenticate, authorizeRoles("admin"), deleteBlog);

export default router;
