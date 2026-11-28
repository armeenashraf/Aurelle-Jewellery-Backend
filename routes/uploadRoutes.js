import { Router } from "express";
import upload from "../middleware/upload.js";
import { protect, admin } from "../middleware/auth.js";

const router = Router();

// POST /api/upload  (admin) - form-data field name: "image"
router.post("/", protect, admin, upload.single("image"), (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error("No image received");
  }
  res.status(201).json({ path: `/uploads/${req.file.filename}` });
});

export default router;
