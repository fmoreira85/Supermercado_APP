import jwt from "jsonwebtoken";
import { config } from "../config.js";
import { readStore } from "../data/store.js";

export function requireAuth(req, res, next) {
  const authorization = req.headers.authorization || "";
  const token = authorization.startsWith("Bearer ")
    ? authorization.slice("Bearer ".length)
    : "";

  if (!token) {
    return res.status(401).json({ message: "Token nao informado." });
  }

  try {
    const payload = jwt.verify(token, config.jwtSecret);
    const store = readStore();
    const user = store.users.find((item) => item.id === payload.sub);

    if (!user) {
      return res.status(401).json({ message: "Usuario nao encontrado." });
    }

    req.user = user;
    return next();
  } catch (error) {
    return res.status(401).json({ message: "Token invalido." });
  }
}
