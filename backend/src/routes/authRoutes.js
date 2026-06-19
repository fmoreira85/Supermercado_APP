import { Router } from "express";
import jwt from "jsonwebtoken";
import { config } from "../config.js";
import { readStore } from "../data/store.js";
import { requireAuth } from "../middleware/auth.js";
import { verifyPassword } from "../utils/security.js";

const router = Router();

function createToken(user) {
  return jwt.sign(
    {
      role: user.role,
      email: user.email
    },
    config.jwtSecret,
    {
      subject: user.id,
      expiresIn: "12h"
    }
  );
}

router.post("/login", (req, res) => {
  const { email, password } = req.body || {};
  const store = readStore();
  const user = store.users.find(
    (item) => item.email.toLowerCase() === String(email || "").toLowerCase()
  );

  if (!user || !verifyPassword(String(password || ""), user.passwordHash)) {
    return res.status(401).json({ message: "Email ou senha invalidos." });
  }

  return res.json({
    token: createToken(user),
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
});

router.get("/me", requireAuth, (req, res) => {
  return res.json({
    user: {
      id: req.user.id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role
    }
  });
});

export default router;
