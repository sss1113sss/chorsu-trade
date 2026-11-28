const express = require("express");
const { z } = require("zod");
const { randomUUID } = require("crypto");
const db = require("../db");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();

const UNITS = ["kg", "l", "pc", "box", "can"];

function shapeProduct(p) {
  return {
    id: p.id,
    sup: p.supplier_id,
    cat: p.category_id,
    unit: p.unit,
    price: p.price,
    moq: p.moq,
    hidden: !!p.hidden,
    name: { ru: p.name_ru, uz: p.name_uz, en: p.name_en },
  };
}

// GET /api/products?category=&city=&q=  — public catalog (hidden products excluded)
router.get("/", (req, res) => {
  const { category, city, q } = req.query;
  let sql = `
    SELECT p.* FROM products p
    JOIN companies c ON c.id = p.supplier_id
    WHERE p.hidden = 0
  `;
  const params = [];
  if (category && category !== "all") {
    sql += " AND p.category_id = ?";
    params.push(category);
  }
  if (city && city !== "all") {
    sql += " AND c.city = ?";
    params.push(city);
  }
  if (q) {
    sql += " AND (p.name_ru LIKE ? OR p.name_uz LIKE ? OR p.name_en LIKE ? OR c.name LIKE ?)";
    const like = `%${q}%`;
    params.push(like, like, like, like);
  }
  sql += " ORDER BY p.created_at DESC";
  const rows = db.prepare(sql).all(...params);
  res.json(rows.map(shapeProduct));
});

// GET /api/products/mine — vendor's own products, including hidden ones (must be before /:id)
router.get("/mine", requireAuth, requireRole("vendor"), (req, res) => {
  const rows = db.prepare("SELECT * FROM products WHERE supplier_id = ? ORDER BY created_at DESC").all(req.user.companyId);
  res.json(rows.map(shapeProduct));
});

router.get("/:id", (req, res) => {
  const p = db.prepare("SELECT * FROM products WHERE id = ?").get(req.params.id);
  if (!p) return res.status(404).json({ error: "Product not found" });
  res.json(shapeProduct(p));
});

const nameSchema = z.union([
  z.string().min(1),
  z.object({ ru: z.string().min(1), uz: z.string().min(1), en: z.string().min(1) }),
]);

const createSchema = z.object({
  name: nameSchema,
  cat: z.string().min(1),
  unit: z.enum(UNITS),
  price: z.number().positive(),
  moq: z.number().int().positive(),
});

function normalizeName(name) {
  if (typeof name === "string") return { ru: name, uz: name, en: name };
  return name;
}

// POST /api/products — vendor creates a new SKU under their own company
router.post("/", requireAuth, requireRole("vendor"), (req, res) => {
  const parsed = createSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message });
  const data = parsed.data;

  const category = db.prepare("SELECT id FROM categories WHERE id = ?").get(data.cat);
  if (!category) return res.status(400).json({ error: "Unknown category" });

  const id = "p" + randomUUID().slice(0, 8);
  const n = normalizeName(data.name);
  db.prepare(
    "INSERT INTO products (id,supplier_id,category_id,name_ru,name_uz,name_en,unit,price,moq,hidden) VALUES (?,?,?,?,?,?,?,?,?,0)"
  ).run(id, req.user.companyId, data.cat, n.ru, n.uz, n.en, data.unit, data.price, data.moq);

  res.status(201).json(shapeProduct(db.prepare("SELECT * FROM products WHERE id = ?").get(id)));
});

const patchSchema = z.object({
  name: nameSchema.optional(),
  cat: z.string().min(1).optional(),
  unit: z.enum(UNITS).optional(),
  price: z.number().positive().optional(),
  moq: z.number().int().positive().optional(),
  hidden: z.boolean().optional(),
});

// PATCH /api/products/:id — vendor edits their own product (price, moq, hide/show, etc.)
router.patch("/:id", requireAuth, requireRole("vendor"), (req, res) => {
  const product = db.prepare("SELECT * FROM products WHERE id = ?").get(req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  if (product.supplier_id !== req.user.companyId) return res.status(403).json({ error: "You don't own this product" });

  const parsed = patchSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message });
  const data = parsed.data;

  const next = {
    name_ru: product.name_ru, name_uz: product.name_uz, name_en: product.name_en,
    category_id: data.cat ?? product.category_id,
    unit: data.unit ?? product.unit,
    price: data.price ?? product.price,
    moq: data.moq ?? product.moq,
    hidden: data.hidden === undefined ? product.hidden : (data.hidden ? 1 : 0),
  };
  if (data.name) {
    const n = normalizeName(data.name);
    next.name_ru = n.ru; next.name_uz = n.uz; next.name_en = n.en;
  }

  db.prepare(
    "UPDATE products SET name_ru=?, name_uz=?, name_en=?, category_id=?, unit=?, price=?, moq=?, hidden=? WHERE id=?"
  ).run(next.name_ru, next.name_uz, next.name_en, next.category_id, next.unit, next.price, next.moq, next.hidden, product.id);

  res.json(shapeProduct(db.prepare("SELECT * FROM products WHERE id = ?").get(product.id)));
});

// DELETE /api/products/:id — vendor removes their own product
router.delete("/:id", requireAuth, requireRole("vendor"), (req, res) => {
  const product = db.prepare("SELECT * FROM products WHERE id = ?").get(req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  if (product.supplier_id !== req.user.companyId) return res.status(403).json({ error: "You don't own this product" });

  db.prepare("DELETE FROM products WHERE id = ?").run(product.id);
  res.status(204).send();
});

module.exports = router;
