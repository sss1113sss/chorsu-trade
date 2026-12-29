const express = require("express");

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
// Until signatures are verified, callbacks are rejected and never touch an order:
// otherwise anyone who knows an order id could mark it as paid.
router.post(["/payme/webhook", "/click/webhook", "/uzcard/webhook"], (_req, res) => {
  res.status(501).json({ error: "Payment provider is not connected yet" });
});

module.exports = router;
