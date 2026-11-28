const express = require("express");
const db = require("../db");

const router = express.Router();

function shapeSupplier(s, categories) {
  return {
    id: s.id,
    name: s.name,
    city: s.city,
    verified: !!s.verified,
    rating: s.rating,
    description: { ru: s.description_ru, uz: s.description_uz, en: s.description_en },
    categories,
  };
}

function categoriesFor(supplierId) {
  return db
    .prepare("SELECT DISTINCT category_id FROM products WHERE supplier_id = ? AND hidden = 0")
    .all(supplierId)
    .map((r) => r.category_id);
}

router.get("/", (_req, res) => {
  const rows = db.prepare("SELECT * FROM companies ORDER BY rating DESC").all();
  res.json(rows.map((s) => shapeSupplier(s, categoriesFor(s.id))));
});

router.get("/:id", (req, res) => {
  const s = db.prepare("SELECT * FROM companies WHERE id = ?").get(req.params.id);
  if (!s) return res.status(404).json({ error: "Supplier not found" });
  res.json(shapeSupplier(s, categoriesFor(s.id)));
});

module.exports = router;
