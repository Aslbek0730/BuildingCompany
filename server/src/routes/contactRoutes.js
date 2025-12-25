import express from "express";
import { createContact, listContacts, updateContactStatus } from "../controllers/contactController.js";
import { authenticate, authorizeRoles } from "../middleware/auth.js";

const router = express.Router();

router.post("/", createContact);
router.get("/", authenticate, authorizeRoles("admin", "editor"), listContacts);
router.put("/:id", authenticate, authorizeRoles("admin", "editor"), updateContactStatus);

export default router;
