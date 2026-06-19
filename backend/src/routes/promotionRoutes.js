import crypto from "node:crypto";
import { Router } from "express";
import { readStore, updateStore } from "../data/store.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

function enrichPromotion(store, promotion) {
  const category = store.categories.find((item) => item.id === promotion.categoryId);

  return {
    ...promotion,
    categoryName: category?.name || "Sem categoria",
    categorySlug: category?.slug || ""
  };
}

function normalizePromotionPayload(payload = {}, currentPromotion = {}) {
  return {
    ...currentPromotion,
    name: String(payload.name || currentPromotion.name || "").trim(),
    description: String(payload.description || currentPromotion.description || "").trim(),
    imageUrl: String(payload.imageUrl || currentPromotion.imageUrl || "").trim(),
    oldPrice: Number(payload.oldPrice ?? currentPromotion.oldPrice ?? 0),
    promotionalPrice: Number(
      payload.promotionalPrice ?? currentPromotion.promotionalPrice ?? 0
    ),
    categoryId: String(payload.categoryId || currentPromotion.categoryId || "").trim(),
    whatsappMessage: String(
      payload.whatsappMessage || currentPromotion.whatsappMessage || ""
    ).trim(),
    active: Boolean(payload.active ?? currentPromotion.active ?? true),
    featured: Boolean(payload.featured ?? currentPromotion.featured ?? false),
    startDate: String(payload.startDate || currentPromotion.startDate || "").trim(),
    endDate: String(payload.endDate || currentPromotion.endDate || "").trim(),
    updatedAt: new Date().toISOString()
  };
}

router.get("/", (req, res) => {
  const store = readStore();
  const category = String(req.query.category || "").trim();

  let promotions = store.promotions.filter((item) => item.active);

  if (category) {
    const matchedCategory = store.categories.find((item) => item.slug === category);
    promotions = promotions.filter(
      (item) => item.categoryId === matchedCategory?.id
    );
  }

  return res.json(promotions.map((item) => enrichPromotion(store, item)));
});

router.get("/:id", (req, res) => {
  const store = readStore();
  const promotion = store.promotions.find(
    (item) => item.id === req.params.id && item.active
  );

  if (!promotion) {
    return res.status(404).json({ message: "Promocao nao encontrada." });
  }

  return res.json(enrichPromotion(store, promotion));
});

router.get("/admin/all", requireAuth, (req, res) => {
  const store = readStore();
  return res.json(store.promotions.map((item) => enrichPromotion(store, item)));
});

router.post("/admin", requireAuth, (req, res) => {
  const basePromotion = normalizePromotionPayload(req.body);

  if (!basePromotion.name || !basePromotion.promotionalPrice) {
    return res.status(400).json({
      message: "Nome e preco promocional sao obrigatorios."
    });
  }

  const promotion = {
    ...basePromotion,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString()
  };

  updateStore((store) => {
    store.promotions.unshift(promotion);
    return store;
  });

  return res.status(201).json(promotion);
});

router.put("/admin/:id", requireAuth, (req, res) => {
  let updatedPromotion = null;

  updateStore((store) => {
    const index = store.promotions.findIndex((item) => item.id === req.params.id);

    if (index === -1) {
      return store;
    }

    updatedPromotion = normalizePromotionPayload(req.body, store.promotions[index]);
    store.promotions[index] = updatedPromotion;
    return store;
  });

  if (!updatedPromotion) {
    return res.status(404).json({ message: "Promocao nao encontrada." });
  }

  return res.json(updatedPromotion);
});

router.patch("/admin/:id/toggle", requireAuth, (req, res) => {
  let updatedPromotion = null;

  updateStore((store) => {
    const promotion = store.promotions.find((item) => item.id === req.params.id);

    if (!promotion) {
      return store;
    }

    promotion.active = !promotion.active;
    promotion.updatedAt = new Date().toISOString();
    updatedPromotion = promotion;
    return store;
  });

  if (!updatedPromotion) {
    return res.status(404).json({ message: "Promocao nao encontrada." });
  }

  return res.json(updatedPromotion);
});

router.delete("/admin/:id", requireAuth, (req, res) => {
  let deleted = false;

  updateStore((store) => {
    const nextPromotions = store.promotions.filter((item) => item.id !== req.params.id);
    deleted = nextPromotions.length !== store.promotions.length;
    store.promotions = nextPromotions;
    return store;
  });

  if (!deleted) {
    return res.status(404).json({ message: "Promocao nao encontrada." });
  }

  return res.status(204).send();
});

export default router;
