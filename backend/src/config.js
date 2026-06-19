import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

export const config = {
  port: Number(process.env.PORT || 4000),
  jwtSecret: process.env.JWT_SECRET || "supermercado-app-secret",
  dataFilePath: path.join(rootDir, "data", "store.json"),
  uploadsDir: path.join(rootDir, "uploads"),
  publicUploadsPath: "/uploads"
};
