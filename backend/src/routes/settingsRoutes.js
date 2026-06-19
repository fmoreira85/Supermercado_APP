import { Router } from "express";
import { readStore, updateStore } from "../data/store.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", (req, res) => {
  const store = readStore();
  return res.json(store.settings);
});

router.put("/", requireAuth, (req, res) => {
  let updatedSettings = null;

  updateStore((store) => {
    store.settings = {
      ...store.settings,
      marketName: String(req.body?.marketName || store.settings.marketName).trim(),
      logoUrl: String(req.body?.logoUrl || store.settings.logoUrl).trim(),
      whatsappNumber: String(
        req.body?.whatsappNumber || store.settings.whatsappNumber
      ).trim(),
      address: String(req.body?.address || store.settings.address).trim(),
      primaryColor: String(
        req.body?.primaryColor || store.settings.primaryColor
      ).trim(),
      secondaryColor: String(
        req.body?.secondaryColor || store.settings.secondaryColor
      ).trim(),
      updatedAt: new Date().toISOString()
    };
    updatedSettings = store.settings;
    return store;
  });

  return res.json(updatedSettings);
});

export default router;
