import crypto from "node:crypto";
import { Router } from "express";
import { readStore, updateStore } from "../data/store.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

function slugify(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

router.get("/", (req, res) => {
  const store = readStore();
  return res.json(store.categories.filter((item) => item.active));
});

router.get("/admin/all", requireAuth, (req, res) => {
  const store = readStore();
  return res.json(store.categories);
});

router.post("/admin", requireAuth, (req, res) => {
  const name = String(req.body?.name || "").trim();

  if (!name) {
    return res.status(400).json({ message: "Nome da categoria e obrigatorio." });
  }

  const category = {
    id: crypto.randomUUID(),
    name,
    slug: slugify(req.body?.slug || name),
    active: Boolean(req.body?.active ?? true),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  updateStore((store) => {
    store.categories.push(category);
    return store;
  });

  return res.status(201).json(category);
});

router.put("/admin/:id", requireAuth, (req, res) => {
  let updatedCategory = null;

  updateStore((store) => {
    const category = store.categories.find((item) => item.id === req.params.id);

    if (!category) {
      return store;
    }

    category.name = String(req.body?.name || category.name).trim();
    category.slug = slugify(req.body?.slug || category.name);
    category.active = Boolean(req.body?.active ?? category.active);
    category.updatedAt = new Date().toISOString();
    updatedCategory = category;
    return store;
  });

  if (!updatedCategory) {
    return res.status(404).json({ message: "Categoria nao encontrada." });
  }

  return res.json(updatedCategory);
});

router.delete("/admin/:id", requireAuth, (req, res) => {
  let deleted = false;

  updateStore((store) => {
    const nextCategories = store.categories.filter((item) => item.id !== req.params.id);
    deleted = nextCategories.length !== store.categories.length;
    store.categories = nextCategories;
    store.promotions = store.promotions.map((promotion) =>
      promotion.categoryId === req.params.id
        ? { ...promotion, categoryId: "" }
        : promotion
    );
    return store;
  });

  if (!deleted) {
    return res.status(404).json({ message: "Categoria nao encontrada." });
  }

  return res.status(204).send();
});

export default router;
