
import express from "express";
import { createContact } from "../controllers/contactController.js";

const router = express.Router();

// POST: Submit a contact message
router.post("/", createContact);

export default router;
