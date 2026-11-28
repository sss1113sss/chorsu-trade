const express = require("express");
const db = require("../db");

const router = express.Router();

function shapeCategory(c) {
  return {
    id: c.id,
    icon: c.icon,
    tone: c.tone,
    name: { ru: c.name_ru, uz: c.name_uz, en: c.name_en },
  };
}

router.get("/", (_req, res) => {
  const rows = db.prepare("SELECT * FROM categories").all();
  res.json(rows.map(shapeCategory));
});

module.exports = router;
