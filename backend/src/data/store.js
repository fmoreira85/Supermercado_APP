import fs from "node:fs";
import path from "node:path";
import { config } from "../config.js";
import { createSeedStore } from "./seed.js";

function ensureParentDir(filePath) {
  const dirPath = path.dirname(filePath);
  fs.mkdirSync(dirPath, { recursive: true });
}

export function ensureStore() {
  ensureParentDir(config.dataFilePath);
  fs.mkdirSync(config.uploadsDir, { recursive: true });

  if (!fs.existsSync(config.dataFilePath)) {
    fs.writeFileSync(
      config.dataFilePath,
      JSON.stringify(createSeedStore(), null, 2),
      "utf8"
    );
  }
}

export function readStore() {
  ensureStore();
  return JSON.parse(fs.readFileSync(config.dataFilePath, "utf8"));
}

export function writeStore(nextStore) {
  ensureStore();
  fs.writeFileSync(config.dataFilePath, JSON.stringify(nextStore, null, 2), "utf8");
  return nextStore;
}

export function updateStore(mutator) {
  const currentStore = readStore();
  const nextStore = mutator(structuredClone(currentStore)) || currentStore;
  return writeStore(nextStore);
}
