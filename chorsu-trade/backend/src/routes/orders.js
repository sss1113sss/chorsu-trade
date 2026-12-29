const express = require("express");
const { z } = require("zod");
const db = require("../db");
const { optionalAuth, requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();

const PAYMENT_METHODS = ["invoice", "payme", "click", "uzcard"];
const ORDER_STATUSES = ["new", "confirmed", "shipped", "delivered"];

function shapeOrder(order, items) {
  return {
    id: order.id,
    date: order.created_at,
    status: order.status,
    payment: order.payment_method,
    total: order.total,
    company: order.company_name,
    contact: order.contact_person,
    phone: order.phone,
    city: order.city,
    address: order.address,
    comment: order.comment,
    items: items.map((it) => ({
      productId: it.product_id,
      supplierId: it.supplier_id,
      name: { ru: it.name_ru, uz: it.name_uz, en: it.name_en },
      unit: it.unit,
      price: it.price,
      qty: it.qty,
    })),
  };
}

function getItems(orderId) {
  return db.prepare("SELECT * FROM order_items WHERE order_id = ?").all(orderId);
}

// Line items this user may see: all of them for the buyer, only their own for a vendor.
function visibleItems(order, user) {
  if (user.role === "vendor") return getItems(order.id).filter((it) => it.supplier_id === user.companyId);
  return order.buyer_user_id === user.id ? getItems(order.id) : [];
}

const createSchema = z.object({
  items: z.array(z.object({ productId: z.string(), qty: z.number().int().positive() })).min(1),
  companyName: z.string().min(1),
  contactPerson: z.string().min(1),
  phone: z.string().min(1),
  city: z.string().min(1),
  address: z.string().optional().default(""),
  comment: z.string().optional().default(""),
  payment: z.enum(PAYMENT_METHODS),
});

// POST /api/orders — place an order. Works for guests and logged-in buyers.
// Prices and MOQ are re-validated against the database, never trusted from the client.
router.post("/", optionalAuth, (req, res) => {
  const parsed = createSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message });
  const data = parsed.data;

  const resolvedItems = [];
  for (const line of data.items) {
    const product = db.prepare("SELECT * FROM products WHERE id = ?").get(line.productId);
    if (!product || product.hidden) {
      return res.status(400).json({ error: `Product ${line.productId} is not available` });
    }
    if (line.qty < product.moq) {
      return res.status(400).json({ error: `Quantity for "${product.name_en}" is below the minimum order of ${product.moq} ${product.unit}` });
    }
    resolvedItems.push({ product, qty: line.qty });
  }

  const total = resolvedItems.reduce((sum, l) => sum + l.product.price * l.qty, 0);
  const orderId = "UZH-" + Date.now().toString().slice(-8);

  const insertOrder = db.prepare(
    "INSERT INTO orders (id,buyer_user_id,company_name,contact_person,phone,city,address,comment,payment_method,status,total) VALUES (?,?,?,?,?,?,?,?,?, 'new', ?)"
  );
  const insertItem = db.prepare(
    "INSERT INTO order_items (order_id,product_id,supplier_id,name_ru,name_uz,name_en,unit,price,qty) VALUES (?,?,?,?,?,?,?,?,?)"
  );

  db.transaction(() => {
    insertOrder.run(
      orderId,
      req.user ? req.user.id : null,
      data.companyName,
      data.contactPerson,
      data.phone,
      data.city,
      data.address,
      data.comment,
      data.payment,
      total
    );
    for (const l of resolvedItems) {
      insertItem.run(orderId, l.product.id, l.product.supplier_id, l.product.name_ru, l.product.name_uz, l.product.name_en, l.product.unit, l.product.price, l.qty);
    }
  })();

  const order = db.prepare("SELECT * FROM orders WHERE id = ?").get(orderId);
  res.status(201).json(shapeOrder(order, getItems(orderId)));
});

// GET /api/orders/mine — buyer's own order history (requires login)
router.get("/mine", requireAuth, requireRole("buyer"), (req, res) => {
  const orders = db.prepare("SELECT * FROM orders WHERE buyer_user_id = ? ORDER BY created_at DESC").all(req.user.id);
  res.json(orders.map((o) => shapeOrder(o, getItems(o.id))));
});

// GET /api/orders/vendor/mine — orders containing this vendor's products, with only their line items
router.get("/vendor/mine", requireAuth, requireRole("vendor"), (req, res) => {
  const orders = db.prepare("SELECT * FROM orders ORDER BY created_at DESC").all();
  const result = [];
  for (const o of orders) {
    const items = getItems(o.id).filter((it) => it.supplier_id === req.user.companyId);
    if (items.length === 0) continue;
    const shaped = shapeOrder(o, items);
    shaped.vendorTotal = items.reduce((sum, it) => sum + it.price * it.qty, 0);
    result.push(shaped);
  }
  res.json(result);
});

// GET /api/orders/:id — the buyer who placed the order, or a vendor whose products are in it.
// Orders hold a name, phone and address and their ids are guessable, so everyone else gets
// the same 404 as for an order that does not exist. Guests see their order in the POST response.
router.get("/:id", requireAuth, (req, res) => {
  const order = db.prepare("SELECT * FROM orders WHERE id = ?").get(req.params.id);
  const items = order ? visibleItems(order, req.user) : [];
  if (items.length === 0) return res.status(404).json({ error: "Order not found" });
  res.json(shapeOrder(order, items));
});

const statusSchema = z.object({ status: z.enum(ORDER_STATUSES) });

// PATCH /api/orders/:id/status — vendor advances an order through New → Confirmed → Shipped → Delivered
router.patch("/:id/status", requireAuth, requireRole("vendor"), (req, res) => {
  const order = db.prepare("SELECT * FROM orders WHERE id = ?").get(req.params.id);
  if (!order) return res.status(404).json({ error: "Order not found" });

  const hasVendorItems = db
    .prepare("SELECT 1 FROM order_items WHERE order_id = ? AND supplier_id = ? LIMIT 1")
    .get(order.id, req.user.companyId);
  if (!hasVendorItems) return res.status(403).json({ error: "This order does not contain your products" });

  const parsed = statusSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message });

  const currentIdx = ORDER_STATUSES.indexOf(order.status);
  const nextIdx = ORDER_STATUSES.indexOf(parsed.data.status);
  if (nextIdx !== currentIdx + 1) {
    return res.status(400).json({ error: `Order must move through statuses in order. Current: ${order.status}` });
  }

  db.prepare("UPDATE orders SET status = ? WHERE id = ?").run(parsed.data.status, order.id);
  const updated = db.prepare("SELECT * FROM orders WHERE id = ?").get(order.id);
  res.json(shapeOrder(updated, visibleItems(updated, req.user)));
});

module.exports = router;
