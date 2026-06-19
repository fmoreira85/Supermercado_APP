import crypto from "node:crypto";
import path from "node:path";
import multer from "multer";
import { Router } from "express";
import { config } from "../config.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

const storage = multer.diskStorage({
  destination: config.uploadsDir,
  filename: (req, file, callback) => {
    const extension = path.extname(file.originalname || "").toLowerCase();
    callback(null, `${crypto.randomUUID()}${extension}`);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024
  }
});

router.post("/", requireAuth, upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "Nenhuma imagem foi enviada." });
  }

  return res.status(201).json({
    fileName: req.file.filename,
    imageUrl: `${config.publicUploadsPath}/${req.file.filename}`
  });
});

export default router;
