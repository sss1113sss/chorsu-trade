const { DatabaseSync } = require("node:sqlite");
const path = require("path");
const bcrypt = require("bcryptjs");
const { randomUUID } = require("crypto");

// Uses Node's built-in SQLite module (stable enough for this use case, and avoids
// needing a native-compiled dependency like better-sqlite3). Requires Node >= 22.5.
const DB_PATH = process.env.DB_PATH || path.join(__dirname, "..", "chorsu.db");
const rawDb = new DatabaseSync(DB_PATH);
rawDb.exec("PRAGMA journal_mode = WAL");
rawDb.exec("PRAGMA foreign_keys = ON");

// Thin wrapper so the rest of the codebase can keep using the familiar
// better-sqlite3-style db.prepare(sql).run/get/all(...) and db.transaction() API.
const db = {
  exec: (sql) => rawDb.exec(sql),
  prepare: (sql) => {
    const stmt = rawDb.prepare(sql);
    return {
      run: (...params) => stmt.run(...params),
      get: (...params) => stmt.get(...params),
      all: (...params) => stmt.all(...params),
    };
  },
  transaction: (fn) => {
    return (...args) => {
      rawDb.exec("BEGIN");
      try {
        const result = fn(...args);
        rawDb.exec("COMMIT");
        return result;
      } catch (e) {
        rawDb.exec("ROLLBACK");
        throw e;
      }
    };
  },
};

function migrate() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS companies (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      city TEXT NOT NULL,
      verified INTEGER NOT NULL DEFAULT 0,
      rating REAL NOT NULL DEFAULT 5,
      description_ru TEXT DEFAULT '',
      description_uz TEXT DEFAULT '',
      description_en TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('buyer','vendor')),
      name TEXT NOT NULL,
      phone TEXT,
      company_id TEXT REFERENCES companies(id),
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      name_ru TEXT NOT NULL,
      name_uz TEXT NOT NULL,
      name_en TEXT NOT NULL,
      icon TEXT NOT NULL,
      tone TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      supplier_id TEXT NOT NULL REFERENCES companies(id),
      category_id TEXT NOT NULL REFERENCES categories(id),
      name_ru TEXT NOT NULL,
      name_uz TEXT NOT NULL,
      name_en TEXT NOT NULL,
      unit TEXT NOT NULL,
      price REAL NOT NULL,
      moq INTEGER NOT NULL DEFAULT 1,
      hidden INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      buyer_user_id TEXT REFERENCES users(id),
      company_name TEXT NOT NULL,
      contact_person TEXT NOT NULL,
      phone TEXT NOT NULL,
      city TEXT NOT NULL,
      address TEXT DEFAULT '',
      comment TEXT DEFAULT '',
      payment_method TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','confirmed','shipped','delivered')),
      total REAL NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id TEXT NOT NULL REFERENCES orders(id),
      product_id TEXT NOT NULL REFERENCES products(id),
      supplier_id TEXT NOT NULL,
      name_ru TEXT NOT NULL,
      name_uz TEXT NOT NULL,
      name_en TEXT NOT NULL,
      unit TEXT NOT NULL,
      price REAL NOT NULL,
      qty INTEGER NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_products_supplier ON products(supplier_id);
    CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
    CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);
    CREATE INDEX IF NOT EXISTS idx_order_items_supplier ON order_items(supplier_id);
  `);
}

function seedIfEmpty() {
  const catCount = db.prepare("SELECT COUNT(*) AS n FROM categories").get().n;
  if (catCount > 0) return;

  const insertCat = db.prepare(
    "INSERT INTO categories (id,name_ru,name_uz,name_en,icon,tone) VALUES (?,?,?,?,?,?)"
  );
  const categories = [
    ["produce", "Свежие продукты", "Yangi mahsulotlar", "Fresh Produce", "Carrot", "olive"],
    ["meat", "Мясо и птица", "Go'sht va parranda", "Meat & Poultry", "Beef", "pomegranate"],
    ["dairy", "Молочное и яйца", "Sut va tuxum", "Dairy & Eggs", "Milk", "saffron"],
    ["beverages", "Напитки", "Ichimliklar", "Beverages", "CupSoda", "ink"],
    ["equipment", "Кухонное оборудование", "Oshxona jihozlari", "Kitchen Equipment", "ChefHat", "charcoal"],
    ["disposables", "Одноразовая упаковка", "Bir martali qadoq", "Disposables & Packaging", "Package", "olive"],
    ["cleaning", "Клининг и гигиена", "Tozalash va gigiyena", "Cleaning & Hygiene", "SprayCan", "pomegranate"],
  ];
  db.transaction((rows) => rows.forEach((r) => insertCat.run(...r)))(categories);

  const insertCompany = db.prepare(
    "INSERT INTO companies (id,name,city,verified,rating,description_ru,description_uz,description_en) VALUES (?,?,?,?,?,?,?,?)"
  );
  const companies = [
    ["s1", "Chorsu Fresh Co", "tashkent", 1, 4.8,
      "Ежедневные поставки овощей, зелени и яиц с ферм Ташкентской области.",
      "Toshkent viloyati fermalaridan sabzavot, ko'katlar va tuxumning kundalik yetkazib berilishi.",
      "Daily deliveries of vegetables, herbs and eggs from farms across Tashkent region."],
    ["s2", "Osiyo Gosht", "samarkand", 1, 4.6,
      "Охлаждённое мясо и субпродукты, забой по стандарту халяль.",
      "Sovutilgan go'sht va subproduktlar, halol standartida so'yish.",
      "Chilled meat and offal, halal-standard slaughter."],
    ["s3", "Zarafshon Dairy", "samarkand", 1, 4.9,
      "Молочный завод полного цикла: молоко, творог, сыры для HoReCa.",
      "To'liq tsikldagi sut zavodi: sut, tvorog, HoReCa uchun pishloqlar.",
      "Full-cycle dairy plant: milk, curd cheese and cheeses for HoReCa."],
    ["s4", "Silk Road Beverages", "tashkent", 1, 4.7,
      "Дистрибьютор воды, чая и соковых концентратов для заведений.",
      "Muassasalar uchun suv, choy va sharbat kontsentratlari distribyutori.",
      "Distributor of water, tea and juice concentrates for foodservice venues."],
    ["s5", "ProKitchen Uzbekistan", "tashkent", 1, 4.5,
      "Профессиональное кухонное оборудование и монтаж под ключ.",
      "Professional oshxona jihozlari va kalit topshirish montaji.",
      "Professional kitchen equipment with turnkey installation."],
    ["s6", "EcoPack Andijon", "andijan", 0, 4.4,
      "Экологичная одноразовая упаковка собственного производства.",
      "O'z ishlab chiqarishidan ekologik toza bir martali qadoq.",
      "Eco-friendly disposable packaging, own production."],
    ["s7", "CleanPro Tashkent", "tashkent", 1, 4.6,
      "Профессиональная химия для кухни и зала обслуживания.",
      "Oshxona va xizmat zali uchun professional kimyo.",
      "Professional-grade chemicals for kitchens and dining areas."],
    ["s8", "Fergana Farm Union", "fergana", 0, 4.3,
      "Кооператив фермерских хозяйств Ферганской долины.",
      "Farg'ona vodiysi fermer xo'jaliklari kooperativi.",
      "Cooperative of farming households from the Fergana Valley."],
  ];
  db.transaction((rows) => rows.forEach((r) => insertCompany.run(...r)))(companies);

  const insertProduct = db.prepare(
    "INSERT INTO products (id,supplier_id,category_id,name_ru,name_uz,name_en,unit,price,moq) VALUES (?,?,?,?,?,?,?,?,?)"
  );
  const products = [
    ["p1", "s1", "produce", "Помидоры грунтовые", "Ochiq yer pomidori", "Field Tomatoes", "kg", 6500, 20],
    ["p2", "s8", "produce", "Лук репчатый", "Piyoz", "Yellow Onions", "kg", 3200, 50],
    ["p3", "s1", "produce", "Зелень ассорти", "Ko'katlar aralashmasi", "Fresh Herb Mix", "kg", 12000, 5],
    ["p4", "s2", "meat", "Говяжья вырезка", "Mol go'shti fileysi", "Beef Tenderloin", "kg", 98000, 10],
    ["p5", "s8", "meat", "Куриное филе", "Tovuq filesi", "Chicken Fillet", "kg", 42000, 20],
    ["p6", "s2", "meat", "Бараньи рёбра", "Qo'y qovurg'asi", "Lamb Ribs", "kg", 89000, 10],
    ["p7", "s3", "dairy", "Молоко 3.2%", "Sut 3.2%", "Fresh Milk 3.2%", "l", 8500, 40],
    ["p8", "s3", "dairy", "Творог фермерский", "Fermer tvorogi", "Farmer's Curd Cheese", "kg", 34000, 10],
    ["p9", "s1", "dairy", "Яйцо куриное С1", "Tovuq tuxumi C1", "Chicken Eggs, Grade C1", "pc", 850, 360],
    ["p10", "s4", "beverages", "Вода негазированная 19л", "Gazsiz suv 19l", "Still Water 19L", "box", 19500, 10],
    ["p11", "s4", "beverages", "Чёрный чай листовой 500г", "Qora choy 500g", "Loose Black Tea 500g", "box", 45000, 20],
    ["p12", "s4", "beverages", "Соковый концентрат", "Sharbat kontsentrati", "Juice Concentrate", "l", 68000, 12],
    ["p13", "s5", "equipment", "Индукционная плита", "Induksion plita", "Commercial Induction Stove", "pc", 8200000, 1],
    ["p14", "s5", "equipment", "Стол разделочный", "Ishlov berish stoli", "Stainless Prep Table", "pc", 2450000, 1],
    ["p15", "s5", "equipment", "Блендер профессиональный 3л", "Professional blender 3l", "Commercial Blender 3L", "pc", 3100000, 1],
    ["p16", "s6", "disposables", "Крафт-бокс 500мл", "Kraft quti 500ml", "Kraft Takeaway Box 500ml", "pc", 1200, 500],
    ["p17", "s6", "disposables", "Перчатки одноразовые 100шт", "Bir martali qo'lqop 100 dona", "Disposable Gloves, box of 100", "box", 18000, 20],
    ["p18", "s6", "disposables", "Стакан бумажный 350мл", "Qog'oz stakan 350ml", "Paper Cup 350ml", "pc", 950, 1000],
    ["p19", "s7", "cleaning", "Универсальное чистящее средство 5л", "Universal tozalagich 5l", "Multi-Surface Cleaner 5L", "can", 62000, 4],
    ["p20", "s7", "cleaning", "Средство для мытья посуды 5л", "Idish yuvish vositasi 5l", "Dishwashing Concentrate 5L", "can", 71000, 4],
    ["p21", "s7", "cleaning", "Дезинфицирующий спрей 1л", "Dezinfeksiyalovchi sprey 1l", "Sanitizer Spray 1L", "pc", 34000, 12],
  ];
  db.transaction((rows) => rows.forEach((r) => insertProduct.run(...r)))(products);

  // Demo vendor login for supplier s1 (Chorsu Fresh Co) — mirrors the frontend prototype's demo vendor account.
  const insertUser = db.prepare(
    "INSERT INTO users (id,email,password_hash,role,name,phone,company_id) VALUES (?,?,?,?,?,?,?)"
  );
  insertUser.run(
    randomUUID(),
    "vendor@chorsutrade.uz",
    bcrypt.hashSync("demo1234", 10),
    "vendor",
    "Chorsu Fresh Co",
    "+998712000001",
    "s1"
  );

  console.log("Seeded database: 7 categories, 8 suppliers, 21 products, 1 demo vendor account (vendor@chorsutrade.uz / demo1234).");
}

migrate();
seedIfEmpty();

module.exports = db;
