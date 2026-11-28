const express = require("express");
const bcrypt = require("bcryptjs");
const { z } = require("zod");
const { randomUUID } = require("crypto");
const db = require("../db");
const { signToken } = require("../utils/jwt");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(1),
  phone: z.string().optional(),
  role: z.enum(["buyer", "vendor"]),
  // required when role === "vendor"
  companyName: z.string().min(1).optional(),
  city: z.string().min(1).optional(),
});

function publicUser(u) {
  return { id: u.id, email: u.email, name: u.name, phone: u.phone, role: u.role, companyId: u.company_id };
}

router.post("/register", (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message });
  const data = parsed.data;

  const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(data.email);
  if (existing) return res.status(409).json({ error: "Email already registered" });

  let companyId = null;
  if (data.role === "vendor") {
    if (!data.companyName || !data.city) {
      return res.status(400).json({ error: "companyName and city are required to register as a vendor" });
    }
    companyId = randomUUID();
    db.prepare(
      "INSERT INTO companies (id,name,city,verified,rating) VALUES (?,?,?,0,5)"
    ).run(companyId, data.companyName, data.city);
  }

  const userId = randomUUID();
  db.prepare(
    "INSERT INTO users (id,email,password_hash,role,name,phone,company_id) VALUES (?,?,?,?,?,?,?)"
  ).run(userId, data.email, bcrypt.hashSync(data.password, 10), data.role, data.name, data.phone || null, companyId);

  const user = db.prepare("SELECT * FROM users WHERE id = ?").get(userId);
  const token = signToken({ id: user.id, role: user.role, companyId: user.company_id });
  res.status(201).json({ token, user: publicUser(user) });
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

router.post("/login", (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues[0].message });

  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(parsed.data.email);
  if (!user || !bcrypt.compareSync(parsed.data.password, user.password_hash)) {
    return res.status(401).json({ error: "Invalid email or password" });
  }
  const token = signToken({ id: user.id, role: user.role, companyId: user.company_id });
  res.json({ token, user: publicUser(user) });
});

router.get("/me", requireAuth, (req, res) => {
  const user = db.prepare("SELECT * FROM users WHERE id = ?").get(req.user.id);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json({ user: publicUser(user) });
});

module.exports = router;
