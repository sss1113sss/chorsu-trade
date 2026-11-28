const express = require("express");
const db = require("../db");

const router = express.Router();

const METHODS = [
  { id: "invoice", name: { ru: "Счёт / банковский перевод", uz: "Hisob-faktura / bank o'tkazmasi", en: "Invoice / bank transfer" } },
  { id: "payme", name: { ru: "Payme", uz: "Payme", en: "Payme" } },
  { id: "click", name: { ru: "Click", uz: "Click", en: "Click" } },
  { id: "uzcard", name: { ru: "Uzcard / Humo", uz: "Uzcard / Humo", en: "Uzcard / Humo" } },
];

router.get("/methods", (_req, res) => res.json(METHODS));

/*
 * Webhook stubs for Uzbekistan payment providers.
 *
 * These are NOT live integrations — Payme, Click and Uzcard/Humo each require a
 * signed merchant agreement, sandbox credentials, and provider-specific request
 * signing (Payme uses JSON-RPC with a Base64 auth header; Click uses an MD5
 * signature over specific fields; Uzcard/Humo integrations usually go through a
 * licensed processing partner). Wire the real verification logic here once you
 * have merchant credentials from each provider.
 */
router.post("/payme/webhook", (req, res) => {
  // TODO: verify Payme's Basic-auth signature before trusting the payload.
  handleGenericCallback(req, res, "payme");
});

router.post("/click/webhook", (req, res) => {
  // TODO: verify Click's md5(click_trans_id + service_id + SECRET_KEY + ...) signature.
  handleGenericCallback(req, res, "click");
});

router.post("/uzcard/webhook", (req, res) => {
  // TODO: verify the signature/format required by your Uzcard/Humo processing partner.
  handleGenericCallback(req, res, "uzcard");
});

function handleGenericCallback(req, res, provider) {
  const { orderId, success } = req.body || {};
  if (!orderId) return res.status(400).json({ error: "orderId is required" });

  const order = db.prepare("SELECT * FROM orders WHERE id = ?").get(orderId);
  if (!order) return res.status(404).json({ error: "Order not found" });

  // Demo behaviour only: a successful callback bumps a brand-new order to "confirmed".
  if (success && order.status === "new") {
    db.prepare("UPDATE orders SET status = 'confirmed' WHERE id = ?").run(orderId);
  }
  res.json({ ok: true, provider, orderId });
}

module.exports = router;
