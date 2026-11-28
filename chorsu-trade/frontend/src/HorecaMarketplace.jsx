import React, { useState, useEffect, useMemo, useContext, createContext, useCallback } from "react";
import {
  Search, ShoppingCart, MapPin, Star, ChevronRight, ChevronLeft, Menu, X,
  Plus, Minus, Trash2, Package, Truck, Building2, Filter, ArrowLeft, Globe,
  Carrot, Beef, Milk, CupSoda, ChefHat, SprayCan, BadgeCheck, ClipboardList,
  Receipt, Phone, User, Clock, Check, ChevronDown, Eye, EyeOff, Pencil,
  CreditCard, Landmark, LayoutDashboard, TrendingUp, Boxes, ShoppingBag,
  ArrowRight, Store, Settings, LogIn, LogOut, UserPlus, AlertTriangle,
  RefreshCw, Loader2
} from "lucide-react";

/* ======================================================================
   I18N
====================================================================== */
const UI = {
  ru: {
    brand: "Chorsu Trade", brandTag: "Опт для HoReCa",
    navCatalog: "Каталог", navSuppliers: "Поставщики", navOrders: "Заказы",
    searchPh: "Найти товар, категорию, поставщика…",
    heroEyebrow: "Оптовая B2B-платформа · Узбекистан",
    heroTitle: "Снабжение вашей кухни начинается на складе, а не в дороге",
    heroSub: "Chorsu Trade соединяет отели, рестораны и кафе с проверенными оптовыми поставщиками продуктов, напитков, оборудования и расходников по всему Узбекистану.",
    heroCta: "Открыть каталог", heroCta2: "Стать поставщиком",
    statSuppliers: "поставщиков", statSkus: "позиций в каталоге", statCities: "городов доставки", statDelivery: "средняя доставка",
    zonesEyebrow: "Карта склада", zonesTitle: "Семь зон снабжения",
    zonesSub: "Каждая категория — как отдельная зона склада. Заходите сразу туда, куда нужно.", zoneWord: "ЗОНА",
    featEyebrow: "Ведомость дня", featTitle: "Популярные позиции", viewAll: "Смотреть всё",
    addToCart: "В заказ", added: "Добавлено", moq: "Мин. партия", verified: "Проверен", perUnit: "за", supplier: "Поставщик",
    supEyebrow: "Реестр поставщиков", supTitle: "Проверенные партнёры",
    catalogTitle: "Каталог товаров", catalogSub: "позиций найдено",
    filterCategory: "Категория", filterCity: "Город", filterAll: "Все", filterReset: "Сбросить фильтры",
    noResults: "По вашему запросу ничего не найдено", backToCatalog: "Назад в каталог",
    about: "О поставщике", productsFrom: "Товары поставщика", rating: "Рейтинг", city: "Город", categories: "Категории",
    cartTitle: "Манифест заказа", cartEmpty: "Манифест пуст",
    cartEmptyDesc: "Добавьте товары из каталога — они появятся здесь, как строки в накладной.",
    browseCatalog: "Перейти в каталог", lineItems: "позиций", subtotal: "Итого к оплате",
    checkout: "Оформить заказ", closeCart: "Закрыть",
    checkoutTitle: "Оформление заказа", checkoutSub: "Заполните данные — наш менеджер свяжется для подтверждения счёта.",
    companyName: "Название компании", contactPerson: "Контактное лицо", phone: "Телефон",
    cityField: "Город доставки", address: "Адрес доставки", comment: "Комментарий к заказу",
    commentPh: "Например: доставка после 14:00, отдельный вход со двора…",
    placeOrder: "Отправить заказ", orderSummary: "Сводка манифеста", requiredHint: "Поля со звёздочкой обязательны",
    orderPlacedTitle: "Заказ отправлен поставщикам", orderPlacedSub: "Номер вашего манифеста",
    orderPlacedDesc: "Менеджер свяжется с вами в течение рабочего дня для подтверждения счёта и сроков доставки.",
    backHome: "На главную", myOrders: "Мои заказы", ordersTitle: "История заказов",
    ordersEmpty: "Пока нет ни одного заказа", ordersEmptyDesc: "Оформленные заказы будут отображаться здесь со статусом обработки.",
    orderFrom: "от", orderNum: "Манифест", itemsWord: "позиций",
    footerTag: "Оптовое снабжение HoReCa по всему Узбекистану", footerCatalog: "Каталог",
    footerCompany: "Компания", footerContacts: "Контакты", footerRights: "Демонстрационная версия платформы",
    qty: "Кол-во", min: "мин.", remove: "Удалить",
    heroBadge1: "Опт", heroBadge2: "Проверенные поставщики", heroBadge3: "Доставка по РУз",
    manifestNo: "МАНИФЕСТ №", draft: "ЧЕРНОВИК",
    paymentMethodLabel: "Способ оплаты", paymentInvoice: "Счёт / банковский перевод",
    paymentPayme: "Payme", paymentClick: "Click", paymentUzcard: "Uzcard / Humo", payment: "Оплата",
    statusNew: "Новый", statusConfirmed: "Подтверждён", statusShipped: "В пути", statusDelivered: "Доставлен",
    modeBuyer: "Покупатель", modeVendor: "Поставщик",
    dashEyebrow: "Личный кабинет поставщика", dashDemoNote: "Демо-аккаунт",
    dashOverview: "Обзор", dashOrders: "Заказы", dashProducts: "Товары",
    statTotalOrders: "Всего заказов", statRevenue: "Оборот", statActiveSkus: "Активных SKU", statPending: "В обработке",
    noVendorOrders: "Заказов пока нет", noVendorOrdersDesc: "Заказы от покупателей появятся здесь по мере поступления.",
    orderProgress: "Статус выполнения", advanceStage: "Перевести на следующий этап", allDone: "Заказ выполнен",
    fromCompany: "Компания", contactInfo: "Контакт",
    yourProducts: "Ваши товары", noProducts: "Пока нет ни одного товара",
    addProductTitle: "Добавить товар", productNameField: "Название товара", productCategoryField: "Категория",
    productPriceField: "Цена, сум", productMoqField: "Мин. партия", productUnitField: "Единица",
    addProductBtn: "Добавить в каталог", hideProduct: "Скрыть", showProduct: "Показать", deleteProduct: "Удалить",
    statusLive: "Активен", statusHidden: "Скрыт", dashSubtitle: "Управляйте заказами и карточками товаров",
    // API / auth
    apiSettingsTitle: "Адрес backend API", apiBaseLabel: "URL API-сервера", apiBasePlaceholder: "https://ваш-бэкенд.example.com/api",
    save: "Сохранить", apiConnected: "Подключено", apiErrorTitle: "Нет связи с сервером",
    apiErrorDesc: "Не удалось подключиться к бэкенду по указанному адресу. Проверьте, что сервер запущен и адрес указан верно.",
    retry: "Повторить", changeAddress: "Изменить адрес", connectingToApi: "Подключение к серверу…",
    login: "Войти", register: "Регистрация", logout: "Выйти", email: "Email", password: "Пароль",
    fullName: "Ваше имя", alreadyHaveAccount: "Уже есть аккаунт? Войти", needAccount: "Нет аккаунта? Зарегистрироваться",
    loginTitle: "Вход", registerTitle: "Регистрация", vendorRegisterNote: "Регистрация создаст профиль поставщика",
    submitting: "Отправка…", account: "Аккаунт", guestOrder: "Оформить как гость",
    loginRequiredOrders: "Войдите, чтобы увидеть историю заказов", loginRequiredVendor: "Войдите в аккаунт поставщика",
    close: "Закрыть", or: "или", vendorLoginTitle: "Вход для поставщиков",
    vendorLoginDesc: "Управляйте товарами и заказами вашей компании.",
  },
  uz: {
    brand: "Chorsu Trade", brandTag: "HoReCa uchun ulgurji",
    navCatalog: "Katalog", navSuppliers: "Yetkazib beruvchilar", navOrders: "Buyurtmalar",
    searchPh: "Mahsulot, kategoriya, yetkazib beruvchini qidiring…",
    heroEyebrow: "Ulgurji B2B platforma · O'zbekiston",
    heroTitle: "Oshxonangiz ta'minoti omborda boshlanadi, yo'lda emas",
    heroSub: "Chorsu Trade mehmonxona, restoran va kafelarni O'zbekiston bo'ylab tekshirilgan oziq-ovqat, ichimlik, jihoz va sarf materiallari yetkazib beruvchilari bilan bog'laydi.",
    heroCta: "Katalogni ochish", heroCta2: "Yetkazib beruvchi bo'lish",
    statSuppliers: "yetkazib beruvchi", statSkus: "katalog pozitsiyasi", statCities: "yetkazish shahri", statDelivery: "o'rtacha yetkazish",
    zonesEyebrow: "Ombor xaritasi", zonesTitle: "Ta'minotning yetti zonasi",
    zonesSub: "Har bir kategoriya — alohida ombor zonasi. Kerakli joyga to'g'ridan-to'g'ri o'ting.", zoneWord: "ZONA",
    featEyebrow: "Kunlik ro'yxat", featTitle: "Ommabop pozitsiyalar", viewAll: "Barchasini ko'rish",
    addToCart: "Buyurtmaga", added: "Qo'shildi", moq: "Min. partiya", verified: "Tekshirilgan", perUnit: "narxi", supplier: "Yetkazib beruvchi",
    supEyebrow: "Yetkazib beruvchilar reestri", supTitle: "Tekshirilgan hamkorlar",
    catalogTitle: "Mahsulotlar katalogi", catalogSub: "ta pozitsiya topildi",
    filterCategory: "Kategoriya", filterCity: "Shahar", filterAll: "Barchasi", filterReset: "Filtrlarni tozalash",
    noResults: "So'rovingiz bo'yicha hech narsa topilmadi", backToCatalog: "Katalogga qaytish",
    about: "Yetkazib beruvchi haqida", productsFrom: "Yetkazib beruvchi mahsulotlari", rating: "Reyting", city: "Shahar", categories: "Kategoriyalar",
    cartTitle: "Buyurtma manifesti", cartEmpty: "Manifest bo'sh",
    cartEmptyDesc: "Katalogdan mahsulot qo'shing — ular bu yerda naklandnoy qatorlari kabi paydo bo'ladi.",
    browseCatalog: "Katalogga o'tish", lineItems: "pozitsiya", subtotal: "To'lash uchun jami",
    checkout: "Buyurtmani rasmiylashtirish", closeCart: "Yopish",
    checkoutTitle: "Buyurtmani rasmiylashtirish", checkoutSub: "Ma'lumotlarni to'ldiring — menejerimiz hisobni tasdiqlash uchun bog'lanadi.",
    companyName: "Kompaniya nomi", contactPerson: "Aloqa uchun shaxs", phone: "Telefon",
    cityField: "Yetkazish shahri", address: "Yetkazish manzili", comment: "Buyurtmaga izoh",
    commentPh: "Masalan: 14:00 dan keyin yetkazish, hovlidan alohida kirish…",
    placeOrder: "Buyurtmani yuborish", orderSummary: "Manifest xulosasi", requiredHint: "Yulduzcha bilan belgilangan maydonlar majburiy",
    orderPlacedTitle: "Buyurtma yetkazib beruvchilarga yuborildi", orderPlacedSub: "Manifest raqamingiz",
    orderPlacedDesc: "Menejer ish kuni davomida hisobni va yetkazish muddatlarini tasdiqlash uchun siz bilan bog'lanadi.",
    backHome: "Bosh sahifa", myOrders: "Buyurtmalarim", ordersTitle: "Buyurtmalar tarixi",
    ordersEmpty: "Hozircha buyurtmalar yo'q", ordersEmptyDesc: "Rasmiylashtirilgan buyurtmalar bu yerda holati bilan ko'rsatiladi.",
    orderFrom: "sanasi", orderNum: "Manifest", itemsWord: "pozitsiya",
    footerTag: "O'zbekiston bo'ylab HoReCa uchun ulgurji ta'minot", footerCatalog: "Katalog",
    footerCompany: "Kompaniya", footerContacts: "Aloqa", footerRights: "Demo versiya platforma",
    qty: "Miqdor", min: "min.", remove: "O'chirish",
    heroBadge1: "Ulgurji", heroBadge2: "Tekshirilgan yetkazib beruvchilar", heroBadge3: "O'zbekiston bo'ylab yetkazish",
    manifestNo: "MANIFEST №", draft: "QORALAMA",
    paymentMethodLabel: "To'lov usuli", paymentInvoice: "Hisob-faktura / bank o'tkazmasi",
    paymentPayme: "Payme", paymentClick: "Click", paymentUzcard: "Uzcard / Humo", payment: "To'lov",
    statusNew: "Yangi", statusConfirmed: "Tasdiqlangan", statusShipped: "Yo'lda", statusDelivered: "Yetkazildi",
    modeBuyer: "Xaridor", modeVendor: "Yetkazib beruvchi",
    dashEyebrow: "Yetkazib beruvchi kabineti", dashDemoNote: "Demo hisob",
    dashOverview: "Umumiy ko'rinish", dashOrders: "Buyurtmalar", dashProducts: "Mahsulotlar",
    statTotalOrders: "Jami buyurtmalar", statRevenue: "Aylanma", statActiveSkus: "Faol SKU", statPending: "Jarayonda",
    noVendorOrders: "Hozircha buyurtmalar yo'q", noVendorOrdersDesc: "Xaridorlardan buyurtmalar kelganda bu yerda ko'rinadi.",
    orderProgress: "Bajarilish holati", advanceStage: "Keyingi bosqichga o'tkazish", allDone: "Buyurtma bajarildi",
    fromCompany: "Kompaniya", contactInfo: "Aloqa",
    yourProducts: "Sizning mahsulotlaringiz", noProducts: "Hozircha mahsulot yo'q",
    addProductTitle: "Mahsulot qo'shish", productNameField: "Mahsulot nomi", productCategoryField: "Kategoriya",
    productPriceField: "Narxi, so'm", productMoqField: "Min. partiya", productUnitField: "O'lchov birligi",
    addProductBtn: "Katalogga qo'shish", hideProduct: "Yashirish", showProduct: "Ko'rsatish", deleteProduct: "O'chirish",
    statusLive: "Faol", statusHidden: "Yashirilgan", dashSubtitle: "Buyurtmalar va mahsulot kartochkalarini boshqaring",
    apiSettingsTitle: "Backend API manzili", apiBaseLabel: "API server URL manzili", apiBasePlaceholder: "https://backend-manzilingiz.example.com/api",
    save: "Saqlash", apiConnected: "Ulangan", apiErrorTitle: "Server bilan aloqa yo'q",
    apiErrorDesc: "Ko'rsatilgan manzil bo'yicha backendga ulanib bo'lmadi. Server ishga tushirilganini va manzil to'g'riligini tekshiring.",
    retry: "Qayta urinish", changeAddress: "Manzilni o'zgartirish", connectingToApi: "Serverga ulanmoqda…",
    login: "Kirish", register: "Ro'yxatdan o'tish", logout: "Chiqish", email: "Email", password: "Parol",
    fullName: "Ismingiz", alreadyHaveAccount: "Hisobingiz bormi? Kirish", needAccount: "Hisobingiz yo'qmi? Ro'yxatdan o'ting",
    loginTitle: "Kirish", registerTitle: "Ro'yxatdan o'tish", vendorRegisterNote: "Ro'yxatdan o'tish yetkazib beruvchi profilini yaratadi",
    submitting: "Yuborilmoqda…", account: "Hisob", guestOrder: "Mehmon sifatida buyurtma berish",
    loginRequiredOrders: "Buyurtmalar tarixini ko'rish uchun tizimga kiring", loginRequiredVendor: "Yetkazib beruvchi hisobiga kiring",
    close: "Yopish", or: "yoki", vendorLoginTitle: "Yetkazib beruvchilar uchun kirish",
    vendorLoginDesc: "Kompaniyangiz mahsulotlari va buyurtmalarini boshqaring.",
  },
  en: {
    brand: "Chorsu Trade", brandTag: "Wholesale for HoReCa",
    navCatalog: "Catalog", navSuppliers: "Suppliers", navOrders: "Orders",
    searchPh: "Search products, categories, suppliers…",
    heroEyebrow: "Wholesale B2B platform · Uzbekistan",
    heroTitle: "Your kitchen's supply chain starts in the warehouse, not in traffic",
    heroSub: "Chorsu Trade connects hotels, restaurants and cafés with verified wholesale suppliers of food, beverages, equipment and consumables across Uzbekistan.",
    heroCta: "Open catalog", heroCta2: "Become a supplier",
    statSuppliers: "suppliers", statSkus: "SKUs listed", statCities: "cities delivered", statDelivery: "avg. delivery",
    zonesEyebrow: "Warehouse map", zonesTitle: "Seven supply zones",
    zonesSub: "Every category is its own warehouse zone. Go straight to the one you need.", zoneWord: "ZONE",
    featEyebrow: "Today's manifest", featTitle: "Popular items", viewAll: "View all",
    addToCart: "Add to order", added: "Added", moq: "Min. order", verified: "Verified", perUnit: "per", supplier: "Supplier",
    supEyebrow: "Supplier registry", supTitle: "Verified partners",
    catalogTitle: "Product catalog", catalogSub: "items found",
    filterCategory: "Category", filterCity: "City", filterAll: "All", filterReset: "Reset filters",
    noResults: "No items match your search", backToCatalog: "Back to catalog",
    about: "About the supplier", productsFrom: "Products from this supplier", rating: "Rating", city: "City", categories: "Categories",
    cartTitle: "Order manifest", cartEmpty: "Manifest is empty",
    cartEmptyDesc: "Add items from the catalog — they'll appear here as line items on a waybill.",
    browseCatalog: "Browse catalog", lineItems: "items", subtotal: "Total due",
    checkout: "Proceed to checkout", closeCart: "Close",
    checkoutTitle: "Checkout", checkoutSub: "Fill in your details — our manager will reach out to confirm the invoice.",
    companyName: "Company name", contactPerson: "Contact person", phone: "Phone",
    cityField: "Delivery city", address: "Delivery address", comment: "Order notes",
    commentPh: "E.g. deliver after 2pm, use the courtyard entrance…",
    placeOrder: "Submit order", orderSummary: "Manifest summary", requiredHint: "Fields marked with * are required",
    orderPlacedTitle: "Order sent to suppliers", orderPlacedSub: "Your manifest number",
    orderPlacedDesc: "A manager will contact you within one business day to confirm the invoice and delivery schedule.",
    backHome: "Back home", myOrders: "My orders", ordersTitle: "Order history",
    ordersEmpty: "No orders yet", ordersEmptyDesc: "Orders you place will show up here with their processing status.",
    orderFrom: "placed", orderNum: "Manifest", itemsWord: "items",
    footerTag: "Wholesale HoReCa supply across Uzbekistan", footerCatalog: "Catalog",
    footerCompany: "Company", footerContacts: "Contact", footerRights: "Demo platform",
    qty: "Qty", min: "min", remove: "Remove",
    heroBadge1: "Wholesale", heroBadge2: "Verified suppliers", heroBadge3: "Delivery across Uzbekistan",
    manifestNo: "MANIFEST NO.", draft: "DRAFT",
    paymentMethodLabel: "Payment method", paymentInvoice: "Invoice / bank transfer",
    paymentPayme: "Payme", paymentClick: "Click", paymentUzcard: "Uzcard / Humo", payment: "Payment",
    statusNew: "New", statusConfirmed: "Confirmed", statusShipped: "Shipped", statusDelivered: "Delivered",
    modeBuyer: "Buyer", modeVendor: "Supplier",
    dashEyebrow: "Supplier dashboard", dashDemoNote: "Demo account",
    dashOverview: "Overview", dashOrders: "Orders", dashProducts: "Products",
    statTotalOrders: "Total orders", statRevenue: "Revenue", statActiveSkus: "Active SKUs", statPending: "Pending",
    noVendorOrders: "No orders yet", noVendorOrdersDesc: "Orders from buyers will appear here as they come in.",
    orderProgress: "Order progress", advanceStage: "Advance to next stage", allDone: "Order complete",
    fromCompany: "Company", contactInfo: "Contact",
    yourProducts: "Your products", noProducts: "No products yet",
    addProductTitle: "Add a product", productNameField: "Product name", productCategoryField: "Category",
    productPriceField: "Price, UZS", productMoqField: "Min. order qty", productUnitField: "Unit",
    addProductBtn: "Add to catalog", hideProduct: "Hide", showProduct: "Show", deleteProduct: "Delete",
    statusLive: "Live", statusHidden: "Hidden", dashSubtitle: "Manage incoming orders and product listings",
    apiSettingsTitle: "Backend API address", apiBaseLabel: "API server URL", apiBasePlaceholder: "https://your-backend.example.com/api",
    save: "Save", apiConnected: "Connected", apiErrorTitle: "Can't reach the server",
    apiErrorDesc: "Couldn't connect to the backend at this address. Check that the server is running and the address is correct.",
    retry: "Retry", changeAddress: "Change address", connectingToApi: "Connecting to server…",
    login: "Log in", register: "Sign up", logout: "Log out", email: "Email", password: "Password",
    fullName: "Your name", alreadyHaveAccount: "Already have an account? Log in", needAccount: "Need an account? Sign up",
    loginTitle: "Log in", registerTitle: "Sign up", vendorRegisterNote: "Signing up will create a supplier profile",
    submitting: "Submitting…", account: "Account", guestOrder: "Check out as guest",
    loginRequiredOrders: "Log in to see your order history", loginRequiredVendor: "Log in to your supplier account",
    close: "Close", or: "or", vendorLoginTitle: "Supplier login",
    vendorLoginDesc: "Manage your company's products and incoming orders.",
  },
};

const UNITS = {
  kg: { ru: "кг", uz: "kg", en: "kg" },
  l: { ru: "л", uz: "l", en: "L" },
  pc: { ru: "шт", uz: "dona", en: "pc" },
  box: { ru: "уп.", uz: "quti", en: "box" },
  can: { ru: "канистра", uz: "kanistra", en: "canister" },
};

const CITIES = {
  tashkent: { ru: "Ташкент", uz: "Toshkent", en: "Tashkent" },
  samarkand: { ru: "Самарканд", uz: "Samarqand", en: "Samarkand" },
  andijan: { ru: "Андижан", uz: "Andijon", en: "Andijan" },
  fergana: { ru: "Фергана", uz: "Farg'ona", en: "Fergana" },
};

const ORDER_STATUSES = ["new", "confirmed", "shipped", "delivered"];
const STATUS_KEY = { new: "statusNew", confirmed: "statusConfirmed", shipped: "statusShipped", delivered: "statusDelivered" };

const PAYMENT_METHODS = [
  { id: "invoice", icon: Landmark, key: "paymentInvoice" },
  { id: "payme", icon: CreditCard, key: "paymentPayme" },
  { id: "click", icon: CreditCard, key: "paymentClick" },
  { id: "uzcard", icon: CreditCard, key: "paymentUzcard" },
];

const CATEGORY_ICONS = { Carrot, Beef, Milk, CupSoda, ChefHat, Package, SprayCan };

const DEFAULT_API_BASE = "http://localhost:4000/api";

/* ======================================================================
   HELPERS
====================================================================== */
function fmtPrice(n, lang) {
  const s = Math.round(n).toLocaleString("ru-RU");
  return lang === "en" ? `UZS ${s}` : `${s} ${lang === "ru" ? "сум" : "so'm"}`;
}

async function loadJSON(key, fallback) {
  try {
    const res = await window.storage.get(key, false);
    if (!res) return fallback;
    return JSON.parse(res.value);
  } catch (e) {
    return fallback;
  }
}
async function saveJSON(key, value) {
  try {
    await window.storage.set(key, JSON.stringify(value), false);
  } catch (e) {
    /* noop */
  }
}

async function apiRequest(base, path, { method = "GET", body, token } = {}) {
  let res;
  try {
    res = await fetch(base.replace(/\/$/, "") + path, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch (e) {
    throw new Error("network");
  }
  let data = null;
  try {
    data = await res.json();
  } catch (e) {
    /* empty body, e.g. 204 */
  }
  if (!res.ok) {
    throw new Error((data && data.error) || `Request failed (${res.status})`);
  }
  return data;
}

const DataContext = createContext(null);
const useData = () => useContext(DataContext);
const AuthContext = createContext(null);
const useAuth = () => useContext(AuthContext);

/* ======================================================================
   ROOT APP
====================================================================== */
export default function HorecaMarketplace() {
  const [lang, setLang] = useState("ru");
  const [mode, setModeState] = useState("buyer");
  const [view, setView] = useState({ page: "home" });
  const [cart, setCart] = useState({});
  const [cartReady, setCartReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [apiBase, setApiBase] = useState(DEFAULT_API_BASE);
  const [apiStatus, setApiStatus] = useState("loading"); // loading | ok | error
  const [apiErrorMsg, setApiErrorMsg] = useState("");
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [products, setProducts] = useState([]);

  const [authToken, setAuthToken] = useState(null);
  const [authUser, setAuthUser] = useState(null);
  const [authModal, setAuthModal] = useState(null); // null | { role: 'buyer'|'vendor' }

  const t = UI[lang];

  // Load cart (local) + saved API base + saved auth on first mount
  useEffect(() => {
    (async () => {
      const [c, savedBase, savedToken, savedUser] = await Promise.all([
        loadJSON("cart", {}),
        loadJSON("api_base", DEFAULT_API_BASE),
        loadJSON("auth_token", null),
        loadJSON("auth_user", null),
      ]);
      setCart(c);
      setCartReady(true);
      setApiBase(savedBase || DEFAULT_API_BASE);
      if (savedToken && savedUser) {
        setAuthToken(savedToken);
        setAuthUser(savedUser);
      }
    })();
  }, []);

  useEffect(() => { if (cartReady) saveJSON("cart", cart); }, [cart, cartReady]);

  const apiCall = useCallback(
    (path, opts = {}) => apiRequest(apiBase, path, { ...opts, token: opts.token !== undefined ? opts.token : authToken }),
    [apiBase, authToken]
  );

  const loadCatalog = useCallback(async () => {
    setApiStatus("loading");
    setApiErrorMsg("");
    try {
      const [cats, sups, prods] = await Promise.all([
        apiRequest(apiBase, "/categories"),
        apiRequest(apiBase, "/suppliers"),
        apiRequest(apiBase, "/products"),
      ]);
      setCategories(cats);
      setSuppliers(sups);
      setProducts(prods);
      setApiStatus("ok");
    } catch (e) {
      setApiStatus("error");
      setApiErrorMsg(e.message === "network" ? "network" : e.message);
    }
  }, [apiBase]);

  useEffect(() => { loadCatalog(); }, [loadCatalog]);

  // Validate a restored token once we know the API is reachable
  useEffect(() => {
    if (apiStatus !== "ok" || !authToken) return;
    apiRequest(apiBase, "/auth/me", { token: authToken }).catch(() => {
      setAuthToken(null);
      setAuthUser(null);
      saveJSON("auth_token", null);
      saveJSON("auth_user", null);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiStatus]);

  function go(page, params = {}) {
    setView({ page, ...params });
    setMobileNavOpen(false);
  }

  function setMode(next) {
    setModeState(next);
    setCartOpen(false);
    setMobileNavOpen(false);
    go(next === "vendor" ? "vendor-dashboard" : "home");
  }

  function saveApiBase(next) {
    setApiBase(next);
    saveJSON("api_base", next);
    setSettingsOpen(false);
  }

  function onAuthed(token, user) {
    setAuthToken(token);
    setAuthUser(user);
    saveJSON("auth_token", token);
    saveJSON("auth_user", user);
    setAuthModal(null);
  }
  function logout() {
    setAuthToken(null);
    setAuthUser(null);
    saveJSON("auth_token", null);
    saveJSON("auth_user", null);
    if (mode === "vendor") go("vendor-dashboard");
  }

  function addToCart(productId, qty) {
    setCart((prev) => ({ ...prev, [productId]: (prev[productId] || 0) + qty }));
  }
  function setQty(productId, qty) {
    setCart((prev) => {
      const next = { ...prev };
      if (qty <= 0) delete next[productId];
      else next[productId] = qty;
      return next;
    });
  }
  function removeFromCart(productId) {
    setCart((prev) => {
      const next = { ...prev };
      delete next[productId];
      return next;
    });
  }

  const productsById = useMemo(() => Object.fromEntries(products.map((p) => [p.id, p])), [products]);
  const categoriesById = useMemo(() => Object.fromEntries(categories.map((c) => [c.id, c])), [categories]);
  const suppliersById = useMemo(() => Object.fromEntries(suppliers.map((s) => [s.id, s])), [suppliers]);

  const cartLines = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, qty]) => ({ product: productsById[id], qty }))
        .filter((l) => l.product),
    [cart, productsById]
  );
  const cartCount = cartLines.length;
  const cartTotal = cartLines.reduce((sum, l) => sum + l.product.price * l.qty, 0);

  async function placeOrder(form) {
    const body = {
      items: cartLines.map((l) => ({ productId: l.product.id, qty: l.qty })),
      companyName: form.companyName,
      contactPerson: form.contactPerson,
      phone: form.phone,
      city: form.city,
      address: form.address,
      comment: form.comment,
      payment: form.payment,
    };
    const order = await apiCall("/orders", { method: "POST", body });
    setCart({});
    go("order-confirm", { order });
  }

  const dataCtx = { categories, categoriesById, suppliers, suppliersById, products, productsById, refreshCatalog: loadCatalog };
  const authCtx = { token: authToken, user: authUser, api: apiCall, onAuthed, logout, openAuth: (role) => setAuthModal({ role }) };

  return (
    <AuthContext.Provider value={authCtx}>
      <DataContext.Provider value={dataCtx}>
        <div className="hz-app">
          <Style />
          <Header
            t={t} lang={lang} setLang={setLang} langOpen={langOpen} setLangOpen={setLangOpen}
            go={go} mode={mode} setMode={setMode}
            cartCount={cartCount} onCartClick={() => setCartOpen(true)}
            mobileNavOpen={mobileNavOpen} setMobileNavOpen={setMobileNavOpen}
            onSettingsClick={() => setSettingsOpen(true)}
            apiStatus={apiStatus}
          />

          {apiStatus === "error" && (
            <ApiErrorBanner t={t} onRetry={loadCatalog} onSettings={() => setSettingsOpen(true)} />
          )}

          <main>
            {apiStatus === "loading" ? (
              <LoadingScreen t={t} />
            ) : apiStatus === "error" ? (
              <ApiErrorScreen t={t} onRetry={loadCatalog} onSettings={() => setSettingsOpen(true)} />
            ) : mode === "vendor" ? (
              <VendorDashboard t={t} lang={lang} />
            ) : (
              <>
                {view.page === "home" && <HomePage t={t} lang={lang} go={go} addToCart={addToCart} cart={cart} setQty={setQty} />}
                {view.page === "catalog" && (
                  <CatalogPage t={t} lang={lang} go={go} addToCart={addToCart} cart={cart} setQty={setQty} initialCategory={view.category} />
                )}
                {view.page === "product" && (
                  <ProductPage t={t} lang={lang} go={go} productId={view.id} addToCart={addToCart} cart={cart} setQty={setQty} />
                )}
                {view.page === "vendor" && <VendorPublicPage t={t} lang={lang} go={go} vendorId={view.id} addToCart={addToCart} cart={cart} setQty={setQty} />}
                {view.page === "checkout" && (
                  <CheckoutPage t={t} lang={lang} go={go} cartLines={cartLines} cartTotal={cartTotal} placeOrder={placeOrder} />
                )}
                {view.page === "order-confirm" && <OrderConfirmPage t={t} lang={lang} go={go} order={view.order} />}
                {view.page === "orders" && <OrdersPage t={t} lang={lang} go={go} />}
              </>
            )}
          </main>

          <Footer t={t} go={go} mode={mode} setMode={setMode} />

          {mode === "buyer" && apiStatus === "ok" && (
            <CartDrawer
              open={cartOpen} onClose={() => setCartOpen(false)} t={t} lang={lang}
              lines={cartLines} total={cartTotal} setQty={setQty} removeFromCart={removeFromCart} go={go}
            />
          )}

          {settingsOpen && (
            <ApiSettingsModal t={t} apiBase={apiBase} onSave={saveApiBase} onClose={() => setSettingsOpen(false)} />
          )}

          {authModal && (
            <AuthModal t={t} role={authModal.role} onClose={() => setAuthModal(null)} onAuthed={onAuthed} apiCall={apiCall} />
          )}
        </div>
      </DataContext.Provider>
    </AuthContext.Provider>
  );
}

/* ======================================================================
   API STATUS SCREENS
====================================================================== */
function LoadingScreen({ t }) {
  return (
    <div className="hz-boot-screen">
      <Loader2 size={26} className="hz-spin" />
      <p>{t.connectingToApi}</p>
    </div>
  );
}

function ApiErrorBanner({ t, onRetry, onSettings }) {
  return (
    <div className="hz-api-banner">
      <AlertTriangle size={15} />
      <span>{t.apiErrorTitle}</span>
      <button className="hz-api-banner-btn" onClick={onRetry}><RefreshCw size={13} /> {t.retry}</button>
      <button className="hz-api-banner-btn" onClick={onSettings}><Settings size={13} /> {t.changeAddress}</button>
    </div>
  );
}

function ApiErrorScreen({ t, onRetry, onSettings }) {
  return (
    <section className="hz-section">
      <div className="hz-confirm-card" style={{ margin: "40px auto", maxWidth: 480 }}>
        <div className="hz-confirm-icon" style={{ background: "var(--pomegranate)" }}><AlertTriangle size={24} /></div>
        <h2 className="hz-h2">{t.apiErrorTitle}</h2>
        <p className="hz-confirm-desc">{t.apiErrorDesc}</p>
        <div className="hz-confirm-actions">
          <button className="hz-btn hz-btn-primary" onClick={onRetry}><RefreshCw size={15} /> {t.retry}</button>
          <button className="hz-btn hz-btn-ghost" onClick={onSettings}><Settings size={15} /> {t.changeAddress}</button>
        </div>
      </div>
    </section>
  );
}

function ApiSettingsModal({ t, apiBase, onSave, onClose }) {
  const [value, setValue] = useState(apiBase);
  return (
    <div className="hz-modal-overlay" onClick={onClose}>
      <div className="hz-modal" onClick={(e) => e.stopPropagation()}>
        <div className="hz-modal-head">
          <div className="hz-modal-title"><Settings size={16} /> {t.apiSettingsTitle}</div>
          <button className="hz-icon-btn" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="hz-form-row">
          <label>{t.apiBaseLabel}</label>
          <input value={value} onChange={(e) => setValue(e.target.value)} placeholder={t.apiBasePlaceholder} />
        </div>
        <button className="hz-btn hz-btn-primary hz-btn-full" onClick={() => onSave(value.trim() || DEFAULT_API_BASE)}>
          {t.save}
        </button>
      </div>
    </div>
  );
}

/* ======================================================================
   AUTH MODAL (login / register — used for both buyers and vendors)
====================================================================== */
function AuthModal({ t, role, onClose, onAuthed, apiCall }) {
  const [mode, setModeLocal] = useState("login"); // login | register
  const [form, setForm] = useState({ email: "", password: "", name: "", phone: "", companyName: "", city: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function update(k, v) { setForm((f) => ({ ...f, [k]: v })); }

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      let data;
      if (mode === "login") {
        data = await apiCall("/auth/login", { method: "POST", body: { email: form.email, password: form.password }, token: null });
      } else {
        data = await apiCall("/auth/register", {
          method: "POST",
          token: null,
          body: {
            email: form.email, password: form.password, name: form.name, phone: form.phone, role,
            ...(role === "vendor" ? { companyName: form.companyName, city: form.city } : {}),
          },
        });
      }
      onAuthed(data.token, data.user);
    } catch (err) {
      setError(err.message || "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="hz-modal-overlay" onClick={onClose}>
      <div className="hz-modal" onClick={(e) => e.stopPropagation()}>
        <div className="hz-modal-head">
          <div className="hz-modal-title">
            {role === "vendor" ? <Store size={16} /> : <User size={16} />}
            {role === "vendor" ? t.vendorLoginTitle : mode === "login" ? t.loginTitle : t.registerTitle}
          </div>
          <button className="hz-icon-btn" onClick={onClose}><X size={18} /></button>
        </div>
        {role === "vendor" && <p className="hz-modal-desc">{t.vendorLoginDesc}</p>}

        <form className="hz-modal-form" onSubmit={submit}>
          {mode === "register" && (
            <div className="hz-form-row">
              <label>{t.fullName} *</label>
              <input value={form.name} onChange={(e) => update("name", e.target.value)} required />
            </div>
          )}
          <div className="hz-form-row">
            <label>{t.email} *</label>
            <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} required />
          </div>
          <div className="hz-form-row">
            <label>{t.password} *</label>
            <input type="password" value={form.password} onChange={(e) => update("password", e.target.value)} required minLength={6} />
          </div>
          {mode === "register" && (
            <div className="hz-form-row">
              <label>{t.phone}</label>
              <input value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+998 90 123 45 67" />
            </div>
          )}
          {mode === "register" && role === "vendor" && (
            <>
              <p className="hz-required-hint">{t.vendorRegisterNote}</p>
              <div className="hz-form-row">
                <label>{t.companyName} *</label>
                <input value={form.companyName} onChange={(e) => update("companyName", e.target.value)} required />
              </div>
              <div className="hz-form-row">
                <label>{t.cityField} *</label>
                <input value={form.city} onChange={(e) => update("city", e.target.value)} required placeholder="Tashkent" />
              </div>
            </>
          )}

          {error && <div className="hz-error-text">{error}</div>}

          <button className="hz-btn hz-btn-primary hz-btn-full" type="submit" disabled={busy}>
            {busy ? t.submitting : mode === "login" ? t.login : t.register}
          </button>
        </form>

        <button className="hz-modal-switch" onClick={() => setModeLocal(mode === "login" ? "register" : "login")}>
          {mode === "login" ? t.needAccount : t.alreadyHaveAccount}
        </button>
      </div>
    </div>
  );
}

/* ======================================================================
   HEADER
====================================================================== */
function Header({ t, lang, setLang, langOpen, setLangOpen, go, mode, setMode, cartCount, onCartClick, mobileNavOpen, setMobileNavOpen, onSettingsClick, apiStatus }) {
  const auth = useAuth();
  return (
    <header className="hz-header">
      <div className="hz-header-inner">
        <button className="hz-logo" onClick={() => go("home")}>
          <span className="hz-logo-mark"><Truck size={18} strokeWidth={2.25} /></span>
          <span className="hz-logo-text">
            <span className="hz-logo-name">{t.brand}</span>
            <span className="hz-logo-tag">{t.brandTag}</span>
          </span>
        </button>

        <nav className="hz-nav hz-nav-desktop">
          {mode === "buyer" ? (
            <>
              <button className="hz-nav-link" onClick={() => go("catalog")}>{t.navCatalog}</button>
              <button className="hz-nav-link" onClick={() => go("catalog")}>{t.navSuppliers}</button>
              <button className="hz-nav-link" onClick={() => go("orders")}>{t.navOrders}</button>
            </>
          ) : (
            <span className="hz-nav-vendor-label"><LayoutDashboard size={14} /> {t.dashEyebrow}</span>
          )}
        </nav>

        <div className="hz-header-actions">
          <button className="hz-icon-btn hz-api-dot-btn" onClick={onSettingsClick} title={t.apiSettingsTitle}>
            <Settings size={15} />
            <span className={"hz-api-dot " + (apiStatus === "ok" ? "is-ok" : apiStatus === "error" ? "is-error" : "")} />
          </button>

          <div className="hz-mode-toggle">
            <button className={"hz-mode-opt" + (mode === "buyer" ? " is-active" : "")} onClick={() => setMode("buyer")}>
              <ShoppingBag size={13} /> {t.modeBuyer}
            </button>
            <button className={"hz-mode-opt" + (mode === "vendor" ? " is-active" : "")} onClick={() => setMode("vendor")}>
              <Store size={13} /> {t.modeVendor}
            </button>
          </div>

          {mode === "buyer" && (
            auth.user ? (
              <button className="hz-account-btn" onClick={auth.logout}><User size={14} /> {auth.user.name.split(" ")[0]} <LogOut size={13} /></button>
            ) : (
              <button className="hz-account-btn" onClick={() => auth.openAuth("buyer")}><LogIn size={14} /> {t.login}</button>
            )
          )}

          <div className="hz-lang">
            <button className="hz-lang-btn" onClick={() => setLangOpen((v) => !v)}>
              <Globe size={15} /><span>{lang.toUpperCase()}</span><ChevronDown size={13} />
            </button>
            {langOpen && (
              <div className="hz-lang-menu" onMouseLeave={() => setLangOpen(false)}>
                {["ru", "uz", "en"].map((l) => (
                  <button key={l} className={"hz-lang-opt" + (l === lang ? " is-active" : "")} onClick={() => { setLang(l); setLangOpen(false); }}>
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>
            )}
          </div>

          {mode === "buyer" && (
            <button className="hz-cart-btn" onClick={onCartClick} aria-label="cart">
              <ShoppingCart size={18} />
              {cartCount > 0 && <span className="hz-cart-badge">{cartCount}</span>}
            </button>
          )}

          <button className="hz-burger" onClick={() => setMobileNavOpen((v) => !v)} aria-label="menu">
            {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileNavOpen && mode === "buyer" && (
        <nav className="hz-nav-mobile">
          <button onClick={() => go("catalog")}>{t.navCatalog}</button>
          <button onClick={() => go("catalog")}>{t.navSuppliers}</button>
          <button onClick={() => go("orders")}>{t.navOrders}</button>
        </nav>
      )}
    </header>
  );
}

/* ======================================================================
   HOME PAGE
====================================================================== */
function HomePage({ t, lang, go, addToCart, cart, setQty }) {
  const { products, categories, suppliers } = useData();
  const featured = products.slice(0, 8);
  return (
    <>
      <section className="hz-hero">
        <div className="hz-hero-grid">
          <div className="hz-hero-copy">
            <div className="hz-eyebrow">{t.heroEyebrow}</div>
            <h1 className="hz-h1">{t.heroTitle}</h1>
            <p className="hz-hero-sub">{t.heroSub}</p>
            <div className="hz-hero-actions">
              <button className="hz-btn hz-btn-primary" onClick={() => go("catalog")}>{t.heroCta} <ChevronRight size={16} /></button>
              <button className="hz-btn hz-btn-ghost" onClick={() => go("catalog")}>{t.heroCta2}</button>
            </div>
            <div className="hz-hero-badges">
              <span className="hz-chip"><Package size={13} /> {t.heroBadge1}</span>
              <span className="hz-chip"><BadgeCheck size={13} /> {t.heroBadge2}</span>
              <span className="hz-chip"><Truck size={13} /> {t.heroBadge3}</span>
            </div>
          </div>
          <div className="hz-hero-manifest">
            <div className="hz-manifest-card">
              <div className="hz-manifest-head"><span>{t.manifestNo} 0847</span><span className="hz-manifest-draft">{t.draft}</span></div>
              <div className="hz-manifest-rows">
                {featured.slice(0, 4).map((p) => (
                  <div className="hz-manifest-row" key={p.id}>
                    <span className="hz-manifest-dot" />
                    <span className="hz-manifest-name">{p.name[lang]}</span>
                    <span className="hz-manifest-qty">{p.moq} {UNITS[p.unit][lang]}</span>
                  </div>
                ))}
              </div>
              <div className="hz-manifest-foot">
                <span>{t.subtotal}</span>
                <span className="hz-mono">{fmtPrice(featured.slice(0, 4).reduce((s, p) => s + p.price * p.moq, 0), lang)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StatsStrip t={t} suppliersCount={suppliers.length} productsCount={products.length} />

      <section className="hz-section">
        <div className="hz-section-head">
          <div className="hz-eyebrow">{t.zonesEyebrow}</div>
          <h2 className="hz-h2">{t.zonesTitle}</h2>
          <p className="hz-section-sub">{t.zonesSub}</p>
        </div>
        <div className="hz-zone-grid">
          {categories.map((c, i) => {
            const Icon = CATEGORY_ICONS[c.icon] || Package;
            return (
              <button key={c.id} className={"hz-zone tone-" + c.tone} onClick={() => go("catalog", { category: c.id })}>
                <span className="hz-zone-num">{t.zoneWord} {String(i + 1).padStart(2, "0")}</span>
                <span className="hz-zone-icon"><Icon size={22} strokeWidth={1.8} /></span>
                <span className="hz-zone-name">{c.name[lang]}</span>
                <ChevronRight size={16} className="hz-zone-arrow" />
              </button>
            );
          })}
        </div>
      </section>

      <section className="hz-section">
        <div className="hz-section-head hz-section-head-row">
          <div><div className="hz-eyebrow">{t.featEyebrow}</div><h2 className="hz-h2">{t.featTitle}</h2></div>
          <button className="hz-link-btn" onClick={() => go("catalog")}>{t.viewAll} <ChevronRight size={14} /></button>
        </div>
        <div className="hz-product-grid">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} lang={lang} t={t} go={go} addToCart={addToCart} qtyInCart={cart[p.id] || 0} setQty={setQty} />
          ))}
        </div>
      </section>

      <section className="hz-section">
        <div className="hz-section-head"><div className="hz-eyebrow">{t.supEyebrow}</div><h2 className="hz-h2">{t.supTitle}</h2></div>
        <div className="hz-supplier-grid">
          {suppliers.map((s) => (<SupplierCard key={s.id} supplier={s} lang={lang} t={t} go={go} />))}
        </div>
      </section>
    </>
  );
}

function StatsStrip({ t, suppliersCount, productsCount }) {
  const stats = [
    { n: suppliersCount, label: t.statSuppliers },
    { n: productsCount, label: t.statSkus },
    { n: Object.keys(CITIES).length, label: t.statCities },
    { n: "24" + "\u2009" + "ч", label: t.statDelivery },
  ];
  return (
    <div className="hz-stats">
      <div className="hz-stats-inner">
        {stats.map((s, i) => (
          <div className="hz-stat" key={i}><span className="hz-stat-num hz-mono">{s.n}</span><span className="hz-stat-label">{s.label}</span></div>
        ))}
      </div>
    </div>
  );
}

/* ======================================================================
   PRODUCT CARD
====================================================================== */
function ProductCard({ product, lang, t, go, addToCart, qtyInCart, setQty }) {
  const { categoriesById, suppliersById } = useData();
  const [justAdded, setJustAdded] = useState(false);
  const cat = categoriesById[product.cat];
  const sup = suppliersById[product.sup];
  const Icon = cat ? CATEGORY_ICONS[cat.icon] || Package : Package;

  function handleAdd(e) {
    e.stopPropagation();
    if (qtyInCart > 0) setQty(product.id, qtyInCart + product.moq);
    else addToCart(product.id, product.moq);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  }

  return (
    <div className="hz-card" onClick={() => go("product", { id: product.id })}>
      <div className={"hz-card-tile tone-" + (cat ? cat.tone : "ink")}><Icon size={28} strokeWidth={1.6} /></div>
      <div className="hz-card-body">
        <button className="hz-card-sup" onClick={(e) => { e.stopPropagation(); go("vendor", { id: product.sup }); }}>
          {sup ? sup.name : product.sup}{sup && sup.verified && <BadgeCheck size={12} className="hz-verified-mini" />}
        </button>
        <div className="hz-card-name">{product.name[lang]}</div>
        <div className="hz-card-meta">
          <span className="hz-mono hz-card-price">{fmtPrice(product.price, lang)}</span>
          <span className="hz-card-unit">/ {UNITS[product.unit][lang]}</span>
        </div>
        <div className="hz-card-moq">{t.moq}: <span className="hz-mono">{product.moq} {UNITS[product.unit][lang]}</span></div>
      </div>
      <button className={"hz-add-btn" + (justAdded ? " is-added" : "")} onClick={handleAdd}>
        {justAdded ? <><Check size={14} /> {t.added}</> : <><Plus size={14} /> {t.addToCart}</>}
      </button>
    </div>
  );
}

function SupplierCard({ supplier, lang, t, go }) {
  const { categoriesById } = useData();
  return (
    <button className="hz-sup-card" onClick={() => go("vendor", { id: supplier.id })}>
      <div className="hz-sup-top">
        <div className="hz-sup-avatar"><Building2 size={20} strokeWidth={1.8} /></div>
        {supplier.verified && <span className="hz-verified-badge"><BadgeCheck size={12} /> {t.verified}</span>}
      </div>
      <div className="hz-sup-name">{supplier.name}</div>
      <div className="hz-sup-city"><MapPin size={12} /> {CITIES[supplier.city] ? CITIES[supplier.city][lang] : supplier.city}</div>
      <div className="hz-sup-desc">{supplier.description[lang]}</div>
      <div className="hz-sup-foot">
        <span className="hz-sup-rating"><Star size={12} className="hz-star" /> {supplier.rating}</span>
        <span className="hz-sup-cats">{supplier.categories.map((c) => (categoriesById[c] ? categoriesById[c].name[lang] : c)).join(" · ")}</span>
      </div>
    </button>
  );
}

/* ======================================================================
   CATALOG PAGE
====================================================================== */
function CatalogPage({ t, lang, go, addToCart, cart, setQty, initialCategory }) {
  const { products, categories, suppliersById } = useData();
  const [category, setCategory] = useState(initialCategory || "all");
  const [city, setCity] = useState("all");
  const [query, setQuery] = useState("");

  useEffect(() => { setCategory(initialCategory || "all"); }, [initialCategory]);

  const results = useMemo(() => {
    return products.filter((p) => {
      if (category !== "all" && p.cat !== category) return false;
      const sup = suppliersById[p.sup];
      if (city !== "all" && sup && sup.city !== city) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const hay = (p.name.ru + " " + p.name.uz + " " + p.name.en + " " + (sup ? sup.name : "")).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [category, city, query, products, suppliersById]);

  return (
    <section className="hz-section hz-catalog">
      <div className="hz-section-head">
        <div className="hz-eyebrow">{t.navCatalog}</div>
        <h2 className="hz-h2">{t.catalogTitle}</h2>
        <p className="hz-section-sub">{results.length} {t.catalogSub}</p>
      </div>

      <div className="hz-search-row">
        <div className="hz-search-box"><Search size={16} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.searchPh} /></div>
      </div>

      <div className="hz-catalog-layout">
        <aside className="hz-filters">
          <div className="hz-filter-group">
            <div className="hz-filter-label"><Filter size={13} /> {t.filterCategory}</div>
            <button className={"hz-filter-opt" + (category === "all" ? " is-active" : "")} onClick={() => setCategory("all")}>{t.filterAll}</button>
            {categories.map((c) => (
              <button key={c.id} className={"hz-filter-opt" + (category === c.id ? " is-active" : "")} onClick={() => setCategory(c.id)}>{c.name[lang]}</button>
            ))}
          </div>
          <div className="hz-filter-group">
            <div className="hz-filter-label"><MapPin size={13} /> {t.filterCity}</div>
            <button className={"hz-filter-opt" + (city === "all" ? " is-active" : "")} onClick={() => setCity("all")}>{t.filterAll}</button>
            {Object.keys(CITIES).map((cid) => (
              <button key={cid} className={"hz-filter-opt" + (city === cid ? " is-active" : "")} onClick={() => setCity(cid)}>{CITIES[cid][lang]}</button>
            ))}
          </div>
          {(category !== "all" || city !== "all" || query) && (
            <button className="hz-filter-reset" onClick={() => { setCategory("all"); setCity("all"); setQuery(""); }}>{t.filterReset}</button>
          )}
        </aside>

        <div className="hz-catalog-results">
          {results.length === 0 ? (
            <div className="hz-empty"><Package size={28} strokeWidth={1.4} /><p>{t.noResults}</p></div>
          ) : (
            <div className="hz-product-grid">
              {results.map((p) => (
                <ProductCard key={p.id} product={p} lang={lang} t={t} go={go} addToCart={addToCart} qtyInCart={cart[p.id] || 0} setQty={setQty} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ======================================================================
   PRODUCT PAGE
====================================================================== */
function ProductPage({ t, lang, go, productId, addToCart, cart, setQty }) {
  const { productsById, categoriesById, suppliersById } = useData();
  const product = productsById[productId];
  const [qty, setLocalQty] = useState(product ? product.moq : 1);

  useEffect(() => { if (product) setLocalQty(product.moq); }, [productId]);

  if (!product) {
    return (
      <section className="hz-section">
        <button className="hz-back" onClick={() => go("catalog")}><ArrowLeft size={15} /> {t.backToCatalog}</button>
      </section>
    );
  }

  const cat = categoriesById[product.cat];
  const sup = suppliersById[product.sup];
  const Icon = cat ? CATEGORY_ICONS[cat.icon] || Package : Package;
  const inCart = cart[product.id] || 0;

  return (
    <section className="hz-section">
      <button className="hz-back" onClick={() => go("catalog")}><ArrowLeft size={15} /> {t.backToCatalog}</button>
      <div className="hz-product-layout">
        <div className={"hz-product-visual tone-" + (cat ? cat.tone : "ink")}><Icon size={64} strokeWidth={1.3} /></div>
        <div className="hz-product-info">
          <button className="hz-card-sup hz-product-sup" onClick={() => go("vendor", { id: product.sup })}>
            {sup ? sup.name : product.sup}{sup && sup.verified && <BadgeCheck size={13} className="hz-verified-mini" />}
          </button>
          <h1 className="hz-h1 hz-product-title">{product.name[lang]}</h1>
          <div className="hz-product-cat">{cat ? cat.name[lang] : product.cat} <ChevronRight size={12} /> {sup && CITIES[sup.city] ? CITIES[sup.city][lang] : ""}</div>

          <div className="hz-spec-card">
            <div className="hz-spec-row"><span>{t.perUnit} {UNITS[product.unit][lang]}</span><span className="hz-mono hz-spec-price">{fmtPrice(product.price, lang)}</span></div>
            <div className="hz-spec-row"><span>{t.moq}</span><span className="hz-mono">{product.moq} {UNITS[product.unit][lang]}</span></div>
            <div className="hz-spec-row"><span>{t.supplier}</span><span>{sup ? sup.name : product.sup}</span></div>
          </div>

          <div className="hz-qty-row">
            <div className="hz-stepper">
              <button onClick={() => setLocalQty((q) => Math.max(product.moq, q - product.moq))}><Minus size={14} /></button>
              <span className="hz-mono">{qty} {UNITS[product.unit][lang]}</span>
              <button onClick={() => setLocalQty((q) => q + product.moq)}><Plus size={14} /></button>
            </div>
            <button className="hz-btn hz-btn-primary" onClick={() => addToCart(product.id, qty)}><ShoppingCart size={15} /> {t.addToCart}</button>
          </div>
          {inCart > 0 && <div className="hz-in-cart-hint"><Check size={13} /> {inCart} {UNITS[product.unit][lang]} {t.added.toLowerCase()}</div>}
        </div>
      </div>
    </section>
  );
}

/* ======================================================================
   VENDOR PUBLIC PAGE
====================================================================== */
function VendorPublicPage({ t, lang, go, vendorId, addToCart, cart, setQty }) {
  const { products, suppliersById, categoriesById } = useData();
  const supplier = suppliersById[vendorId];
  if (!supplier) {
    return (
      <section className="hz-section">
        <button className="hz-back" onClick={() => go("catalog")}><ArrowLeft size={15} /> {t.backToCatalog}</button>
      </section>
    );
  }
  const supProducts = products.filter((p) => p.sup === supplier.id);

  return (
    <section className="hz-section">
      <button className="hz-back" onClick={() => go("catalog")}><ArrowLeft size={15} /> {t.backToCatalog}</button>
      <div className="hz-vendor-head">
        <div className="hz-vendor-avatar"><Building2 size={30} strokeWidth={1.6} /></div>
        <div>
          <div className="hz-vendor-name-row">
            <h1 className="hz-h1">{supplier.name}</h1>
            {supplier.verified && <span className="hz-verified-badge"><BadgeCheck size={13} /> {t.verified}</span>}
          </div>
          <div className="hz-vendor-meta">
            <span><MapPin size={13} /> {CITIES[supplier.city] ? CITIES[supplier.city][lang] : supplier.city}</span>
            <span><Star size={13} className="hz-star" /> {supplier.rating} {t.rating}</span>
          </div>
          <div className="hz-vendor-cats">
            {supplier.categories.map((c) => (<span className="hz-chip" key={c}>{categoriesById[c] ? categoriesById[c].name[lang] : c}</span>))}
          </div>
        </div>
      </div>
      <div className="hz-vendor-about"><div className="hz-eyebrow">{t.about}</div><p>{supplier.description[lang]}</p></div>
      <div className="hz-section-head"><div className="hz-eyebrow">{t.productsFrom}</div></div>
      <div className="hz-product-grid">
        {supProducts.map((p) => (
          <ProductCard key={p.id} product={p} lang={lang} t={t} go={go} addToCart={addToCart} qtyInCart={cart[p.id] || 0} setQty={setQty} />
        ))}
      </div>
    </section>
  );
}

/* ======================================================================
   CART DRAWER
====================================================================== */
function CartDrawer({ open, onClose, t, lang, lines, total, setQty, removeFromCart, go }) {
  const { suppliersById } = useData();
  return (
    <>
      <div className={"hz-overlay" + (open ? " is-open" : "")} onClick={onClose} />
      <aside className={"hz-drawer" + (open ? " is-open" : "")}>
        <div className="hz-drawer-head">
          <div>
            <div className="hz-eyebrow"><ClipboardList size={13} style={{ marginRight: 5, verticalAlign: -2 }} />{t.manifestNo} {lines.length > 0 ? "0847" : "—"}</div>
            <div className="hz-drawer-title">{t.cartTitle}</div>
          </div>
          <button className="hz-icon-btn" onClick={onClose}><X size={18} /></button>
        </div>

        {lines.length === 0 ? (
          <div className="hz-empty hz-drawer-empty">
            <Receipt size={30} strokeWidth={1.4} />
            <p className="hz-empty-title">{t.cartEmpty}</p>
            <p className="hz-empty-desc">{t.cartEmptyDesc}</p>
            <button className="hz-btn hz-btn-primary" onClick={() => { onClose(); go("catalog"); }}>{t.browseCatalog}</button>
          </div>
        ) : (
          <>
            <div className="hz-drawer-lines">
              {lines.map(({ product, qty }) => (
                <div className="hz-line" key={product.id}>
                  <div className="hz-line-info">
                    <button className="hz-line-name" onClick={() => { onClose(); go("product", { id: product.id }); }}>{product.name[lang]}</button>
                    <span className="hz-line-sup">{suppliersById[product.sup] ? suppliersById[product.sup].name : product.sup}</span>
                  </div>
                  <div className="hz-line-controls">
                    <div className="hz-stepper hz-stepper-sm">
                      <button onClick={() => setQty(product.id, Math.max(0, qty - product.moq))}><Minus size={12} /></button>
                      <span className="hz-mono">{qty}</span>
                      <button onClick={() => setQty(product.id, qty + product.moq)}><Plus size={12} /></button>
                    </div>
                    <span className="hz-mono hz-line-price">{fmtPrice(product.price * qty, lang)}</span>
                    <button className="hz-line-remove" onClick={() => removeFromCart(product.id)}><Trash2 size={14} /></button>
                  </div>
                </div>
              ))}
            </div>
            <div className="hz-drawer-foot">
              <div className="hz-drawer-total"><span>{t.subtotal} · {lines.length} {t.lineItems}</span><span className="hz-mono hz-drawer-total-num">{fmtPrice(total, lang)}</span></div>
              <button className="hz-btn hz-btn-primary hz-btn-full" onClick={() => { onClose(); go("checkout"); }}>{t.checkout} <ChevronRight size={16} /></button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

/* ======================================================================
   CHECKOUT PAGE
====================================================================== */
function CheckoutPage({ t, lang, go, cartLines, cartTotal, placeOrder }) {
  const auth = useAuth();
  const [form, setForm] = useState({
    companyName: "", contactPerson: auth.user ? auth.user.name : "", phone: auth.user ? (auth.user.phone || "") : "",
    city: "", address: "", comment: "", payment: "invoice",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const requiredOk = form.companyName.trim() && form.contactPerson.trim() && form.phone.trim() && form.city.trim();

  if (cartLines.length === 0) {
    return (
      <section className="hz-section">
        <div className="hz-empty"><Receipt size={30} strokeWidth={1.4} /><p className="hz-empty-title">{t.cartEmpty}</p>
          <button className="hz-btn hz-btn-primary" onClick={() => go("catalog")}>{t.browseCatalog}</button>
        </div>
      </section>
    );
  }

  function update(key, val) { setForm((f) => ({ ...f, [key]: val })); }

  async function submit(e) {
    e.preventDefault();
    if (!requiredOk) return;
    setError(""); setBusy(true);
    try {
      await placeOrder(form);
    } catch (err) {
      setError(err.message || "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="hz-section">
      <button className="hz-back" onClick={() => go("home")}><ArrowLeft size={15} /> {t.backHome}</button>
      <div className="hz-section-head">
        <div className="hz-eyebrow">{t.manifestNo} 0847</div>
        <h2 className="hz-h2">{t.checkoutTitle}</h2>
        <p className="hz-section-sub">{t.checkoutSub}</p>
      </div>

      {!auth.user && (
        <p className="hz-guest-note">
          {t.guestOrder} — {t.or} <button className="hz-inline-link" onClick={() => auth.openAuth("buyer")}>{t.login}</button>
        </p>
      )}

      <div className="hz-checkout-layout">
        <form className="hz-form" onSubmit={submit}>
          <div className="hz-form-row">
            <label>{t.companyName} *</label>
            <input value={form.companyName} onChange={(e) => update("companyName", e.target.value)} placeholder="ООО «Ресторан Оазис»" />
          </div>
          <div className="hz-form-grid">
            <div className="hz-form-row">
              <label>{t.contactPerson} *</label>
              <input value={form.contactPerson} onChange={(e) => update("contactPerson", e.target.value)} placeholder="Азиз Каримов" />
            </div>
            <div className="hz-form-row">
              <label>{t.phone} *</label>
              <input value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+998 90 123 45 67" />
            </div>
          </div>
          <div className="hz-form-grid">
            <div className="hz-form-row">
              <label>{t.cityField} *</label>
              <input value={form.city} onChange={(e) => update("city", e.target.value)} placeholder="Ташкент" />
            </div>
            <div className="hz-form-row">
              <label>{t.address}</label>
              <input value={form.address} onChange={(e) => update("address", e.target.value)} placeholder="ул. Амира Темура, 15" />
            </div>
          </div>
          <div className="hz-form-row">
            <label>{t.comment}</label>
            <textarea rows={3} value={form.comment} onChange={(e) => update("comment", e.target.value)} placeholder={t.commentPh} />
          </div>

          <div className="hz-form-row">
            <label>{t.paymentMethodLabel} *</label>
            <div className="hz-payment-grid">
              {PAYMENT_METHODS.map((m) => (
                <button type="button" key={m.id} className={"hz-payment-opt" + (form.payment === m.id ? " is-active" : "")} onClick={() => update("payment", m.id)}>
                  <m.icon size={18} strokeWidth={1.7} /><span>{t[m.key]}</span>
                </button>
              ))}
            </div>
          </div>

          {error && <div className="hz-error-text">{error}</div>}
          <p className="hz-required-hint">{t.requiredHint}</p>
          <button className="hz-btn hz-btn-primary hz-btn-full" type="submit" disabled={!requiredOk || busy}>
            {busy ? t.submitting : <>{t.placeOrder} <ChevronRight size={16} /></>}
          </button>
        </form>

        <div className="hz-summary-card">
          <div className="hz-eyebrow">{t.orderSummary}</div>
          <div className="hz-summary-lines">
            {cartLines.map(({ product, qty }) => (
              <div className="hz-summary-line" key={product.id}>
                <span>{product.name[lang]} <span className="hz-summary-qty hz-mono">×{qty}</span></span>
                <span className="hz-mono">{fmtPrice(product.price * qty, lang)}</span>
              </div>
            ))}
          </div>
          <div className="hz-summary-total"><span>{t.subtotal}</span><span className="hz-mono">{fmtPrice(cartTotal, lang)}</span></div>
        </div>
      </div>
    </section>
  );
}

/* ======================================================================
   ORDER CONFIRM PAGE
====================================================================== */
function OrderConfirmPage({ t, lang, go, order }) {
  if (!order) {
    return (
      <section className="hz-section">
        <button className="hz-btn hz-btn-primary" onClick={() => go("home")}>{t.backHome}</button>
      </section>
    );
  }
  const pm = PAYMENT_METHODS.find((m) => m.id === order.payment);
  return (
    <section className="hz-section hz-confirm">
      <div className="hz-confirm-card">
        <div className="hz-confirm-icon"><Check size={26} strokeWidth={2.4} /></div>
        <h2 className="hz-h2">{t.orderPlacedTitle}</h2>
        <div className="hz-confirm-num"><span>{t.orderPlacedSub}</span><span className="hz-mono hz-confirm-num-val">{order.id}</span></div>
        {pm && <div className="hz-confirm-payment"><pm.icon size={14} /> {t.payment}: {t[pm.key]}</div>}
        <p className="hz-confirm-desc">{t.orderPlacedDesc}</p>
        <div className="hz-confirm-actions">
          <button className="hz-btn hz-btn-primary" onClick={() => go("orders")}>{t.myOrders}</button>
          <button className="hz-btn hz-btn-ghost" onClick={() => go("home")}>{t.backHome}</button>
        </div>
      </div>
    </section>
  );
}

/* ======================================================================
   ORDERS PAGE (buyer)
====================================================================== */
function OrdersPage({ t, lang, go }) {
  const auth = useAuth();
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!auth.user || auth.user.role !== "buyer") return;
    auth.api("/orders/mine").then(setOrders).catch((e) => setError(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auth.user]);

  return (
    <section className="hz-section">
      <div className="hz-section-head">
        <div className="hz-eyebrow"><ClipboardList size={13} style={{ marginRight: 5, verticalAlign: -2 }} />{t.navOrders}</div>
        <h2 className="hz-h2">{t.ordersTitle}</h2>
      </div>

      {!auth.user || auth.user.role !== "buyer" ? (
        <div className="hz-empty">
          <ClipboardList size={30} strokeWidth={1.4} />
          <p className="hz-empty-title">{t.loginRequiredOrders}</p>
          <button className="hz-btn hz-btn-primary" onClick={() => auth.openAuth("buyer")}><LogIn size={15} /> {t.login}</button>
        </div>
      ) : orders === null ? (
        <div className="hz-empty"><Loader2 size={26} strokeWidth={1.5} className="hz-spin" /></div>
      ) : orders.length === 0 ? (
        <div className="hz-empty">
          <ClipboardList size={30} strokeWidth={1.4} />
          <p className="hz-empty-title">{t.ordersEmpty}</p>
          <p className="hz-empty-desc">{t.ordersEmptyDesc}</p>
          <button className="hz-btn hz-btn-primary" onClick={() => go("catalog")}>{t.browseCatalog}</button>
        </div>
      ) : (
        <div className="hz-orders-list">
          {orders.map((o) => (
            <div className="hz-order-card" key={o.id}>
              <div className="hz-order-top">
                <div>
                  <div className="hz-order-num">{t.orderNum} <span className="hz-mono">{o.id}</span></div>
                  <div className="hz-order-date">{t.orderFrom} {new Date(o.date).toLocaleDateString(lang === "en" ? "en-GB" : "ru-RU")}</div>
                </div>
                <span className={"hz-status-badge hz-status-" + (o.status || "new")}>{t[STATUS_KEY[o.status || "new"]]}</span>
              </div>
              <div className="hz-order-items">
                {o.items.slice(0, 3).map((it, i) => (<span key={i} className="hz-order-item">{it.name[lang]}</span>))}
                {o.items.length > 3 && <span className="hz-order-item hz-order-more">+{o.items.length - 3}</span>}
              </div>
              <div className="hz-order-bottom">
                <span>{o.items.length} {t.itemsWord}</span>
                <span className="hz-mono hz-order-total">{fmtPrice(o.total, lang)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
      {error && <div className="hz-error-text" style={{ marginTop: 12 }}>{error}</div>}
    </section>
  );
}

/* ======================================================================
   VENDOR DASHBOARD
====================================================================== */
function VendorDashboard({ t, lang }) {
  const auth = useAuth();
  const [tab, setTab] = useState("overview");
  const [vendorProducts, setVendorProducts] = useState(null);
  const [vendorOrders, setVendorOrders] = useState(null);
  const [error, setError] = useState("");
  const { refreshCatalog } = useData();

  const loadVendorData = useCallback(() => {
    if (!auth.user || auth.user.role !== "vendor") return;
    setError("");
    Promise.all([auth.api("/products/mine"), auth.api("/orders/vendor/mine")])
      .then(([prods, ords]) => { setVendorProducts(prods); setVendorOrders(ords); })
      .catch((e) => setError(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auth.user]);

  useEffect(() => { loadVendorData(); }, [loadVendorData]);

  if (!auth.user || auth.user.role !== "vendor") {
    return (
      <section className="hz-section">
        <div className="hz-empty">
          <Store size={30} strokeWidth={1.4} />
          <p className="hz-empty-title">{t.loginRequiredVendor}</p>
          <button className="hz-btn hz-btn-primary" onClick={() => auth.openAuth("vendor")}><LogIn size={15} /> {t.login}</button>
        </div>
      </section>
    );
  }

  async function updateOrderStatus(orderId, status) {
    await auth.api(`/orders/${orderId}/status`, { method: "PATCH", body: { status } });
    loadVendorData();
  }
  async function createProduct(payload) {
    await auth.api("/products", { method: "POST", body: payload });
    loadVendorData();
    refreshCatalog();
  }
  async function updateProduct(id, patch) {
    await auth.api(`/products/${id}`, { method: "PATCH", body: patch });
    loadVendorData();
    refreshCatalog();
  }
  async function removeProduct(id) {
    await auth.api(`/products/${id}`, { method: "DELETE" });
    loadVendorData();
    refreshCatalog();
  }

  const stats = {
    totalOrders: vendorOrders ? vendorOrders.length : 0,
    revenue: vendorOrders ? vendorOrders.reduce((s, o) => s + (o.vendorTotal || 0), 0) : 0,
    activeSkus: vendorProducts ? vendorProducts.filter((p) => !p.hidden).length : 0,
    pending: vendorOrders ? vendorOrders.filter((o) => (o.status || "new") !== "delivered").length : 0,
  };

  return (
    <section className="hz-section">
      <div className="hz-dash-head">
        <div className="hz-vendor-avatar"><Building2 size={26} strokeWidth={1.7} /></div>
        <div>
          <div className="hz-eyebrow">{t.dashEyebrow}</div>
          <h1 className="hz-h1 hz-dash-title">{auth.user.name}</h1>
          <div className="hz-dash-sub">{t.dashSubtitle} · <button className="hz-inline-link" onClick={auth.logout}>{t.logout}</button></div>
        </div>
      </div>

      <div className="hz-dash-tabs">
        <button className={"hz-dash-tab" + (tab === "overview" ? " is-active" : "")} onClick={() => setTab("overview")}><TrendingUp size={14} /> {t.dashOverview}</button>
        <button className={"hz-dash-tab" + (tab === "orders" ? " is-active" : "")} onClick={() => setTab("orders")}><ClipboardList size={14} /> {t.dashOrders}</button>
        <button className={"hz-dash-tab" + (tab === "products" ? " is-active" : "")} onClick={() => setTab("products")}><Boxes size={14} /> {t.dashProducts}</button>
      </div>

      {error && <div className="hz-error-text" style={{ marginBottom: 16 }}>{error}</div>}

      {vendorProducts === null || vendorOrders === null ? (
        <div className="hz-empty"><Loader2 size={26} strokeWidth={1.5} className="hz-spin" /></div>
      ) : (
        <>
          {tab === "overview" && <VendorOverview t={t} lang={lang} stats={stats} />}
          {tab === "orders" && <VendorOrders t={t} lang={lang} vendorOrders={vendorOrders} updateOrderStatus={updateOrderStatus} />}
          {tab === "products" && (
            <VendorProducts t={t} lang={lang} vendorProducts={vendorProducts} createProduct={createProduct} updateProduct={updateProduct} removeProduct={removeProduct} />
          )}
        </>
      )}
    </section>
  );
}

function VendorOverview({ t, lang, stats }) {
  const cards = [
    { icon: ClipboardList, n: stats.totalOrders, label: t.statTotalOrders },
    { icon: TrendingUp, n: fmtPrice(stats.revenue, lang), label: t.statRevenue },
    { icon: Boxes, n: stats.activeSkus, label: t.statActiveSkus },
    { icon: Clock, n: stats.pending, label: t.statPending },
  ];
  return (
    <div className="hz-dash-stats">
      {cards.map((c, i) => (
        <div className="hz-dash-stat-card" key={i}>
          <div className="hz-dash-stat-icon"><c.icon size={18} strokeWidth={1.8} /></div>
          <div className="hz-dash-stat-num hz-mono">{c.n}</div>
          <div className="hz-dash-stat-label">{c.label}</div>
        </div>
      ))}
    </div>
  );
}

function VendorOrders({ t, lang, vendorOrders, updateOrderStatus }) {
  const [busyId, setBusyId] = useState(null);
  if (vendorOrders.length === 0) {
    return (
      <div className="hz-empty"><ClipboardList size={30} strokeWidth={1.4} /><p className="hz-empty-title">{t.noVendorOrders}</p><p className="hz-empty-desc">{t.noVendorOrdersDesc}</p></div>
    );
  }
  return (
    <div className="hz-orders-list">
      {vendorOrders.map((o) => {
        const status = o.status || "new";
        const stageIdx = ORDER_STATUSES.indexOf(status);
        const nextStatus = ORDER_STATUSES[stageIdx + 1];
        return (
          <div className="hz-order-card hz-vendor-order-card" key={o.id}>
            <div className="hz-order-top">
              <div>
                <div className="hz-order-num">{t.orderNum} <span className="hz-mono">{o.id}</span></div>
                <div className="hz-order-date">{t.orderFrom} {new Date(o.date).toLocaleDateString(lang === "en" ? "en-GB" : "ru-RU")}</div>
              </div>
              <span className={"hz-status-badge hz-status-" + status}>{t[STATUS_KEY[status]]}</span>
            </div>
            <div className="hz-vendor-order-meta">
              <span><strong>{t.fromCompany}:</strong> {o.company}</span>
              <span><strong>{t.contactInfo}:</strong> {o.contact} · {o.phone}</span>
            </div>
            <div className="hz-order-items">
              {o.items.map((it, i) => (<span key={i} className="hz-order-item">{it.name[lang]} <span className="hz-mono">×{it.qty}</span></span>))}
            </div>
            <div className="hz-order-progress">
              <div className="hz-progress-label">{t.orderProgress}</div>
              <div className="hz-progress-steps">
                {ORDER_STATUSES.map((s, i) => (
                  <div key={s} className={"hz-progress-step" + (i <= stageIdx ? " is-done" : "")}>
                    <span className="hz-progress-dot" /><span className="hz-progress-step-label">{t[STATUS_KEY[s]]}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="hz-order-bottom hz-vendor-order-bottom">
              <span className="hz-mono hz-order-total">{fmtPrice(o.vendorTotal, lang)}</span>
              {nextStatus ? (
                <button
                  className="hz-btn hz-btn-primary hz-btn-sm"
                  disabled={busyId === o.id}
                  onClick={async () => { setBusyId(o.id); try { await updateOrderStatus(o.id, nextStatus); } finally { setBusyId(null); } }}
                >
                  {busyId === o.id ? <Loader2 size={14} className="hz-spin" /> : <>{t.advanceStage} <ArrowRight size={14} /></>}
                </button>
              ) : (
                <span className="hz-all-done"><Check size={14} /> {t.allDone}</span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function VendorProducts({ t, lang, vendorProducts, createProduct, updateProduct, removeProduct }) {
  const { categories } = useData();
  const [showAdd, setShowAdd] = useState(false);
  const [newP, setNewP] = useState({ name: "", cat: "", price: "", moq: "", unit: "kg" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => { if (categories.length && !newP.cat) setNewP((p) => ({ ...p, cat: categories[0].id })); }, [categories]);

  async function submitNew(e) {
    e.preventDefault();
    if (!newP.name.trim() || !newP.price || !newP.moq) return;
    setError(""); setBusy(true);
    try {
      await createProduct({ name: newP.name, cat: newP.cat, unit: newP.unit, price: Number(newP.price), moq: Number(newP.moq) });
      setNewP({ name: "", cat: categories[0] ? categories[0].id : "", price: "", moq: "", unit: "kg" });
      setShowAdd(false);
    } catch (err) {
      setError(err.message || "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <div className="hz-dash-products-head">
        <div className="hz-eyebrow" style={{ marginBottom: 0 }}>{t.yourProducts}</div>
        <button className="hz-btn hz-btn-ghost hz-btn-sm" onClick={() => setShowAdd((v) => !v)}><Plus size={14} /> {t.addProductTitle}</button>
      </div>

      {showAdd && (
        <form className="hz-form hz-add-product-form" onSubmit={submitNew}>
          <div className="hz-form-grid">
            <div className="hz-form-row"><label>{t.productNameField} *</label>
              <input value={newP.name} onChange={(e) => setNewP((p) => ({ ...p, name: e.target.value }))} placeholder="Морковь мытая" />
            </div>
            <div className="hz-form-row"><label>{t.productCategoryField}</label>
              <select value={newP.cat} onChange={(e) => setNewP((p) => ({ ...p, cat: e.target.value }))}>
                {categories.map((c) => (<option key={c.id} value={c.id}>{c.name[lang]}</option>))}
              </select>
            </div>
          </div>
          <div className="hz-form-grid hz-form-grid-3">
            <div className="hz-form-row"><label>{t.productPriceField} *</label>
              <input type="number" min="0" value={newP.price} onChange={(e) => setNewP((p) => ({ ...p, price: e.target.value }))} placeholder="5000" />
            </div>
            <div className="hz-form-row"><label>{t.productMoqField} *</label>
              <input type="number" min="1" value={newP.moq} onChange={(e) => setNewP((p) => ({ ...p, moq: e.target.value }))} placeholder="10" />
            </div>
            <div className="hz-form-row"><label>{t.productUnitField}</label>
              <select value={newP.unit} onChange={(e) => setNewP((p) => ({ ...p, unit: e.target.value }))}>
                {Object.keys(UNITS).map((u) => (<option key={u} value={u}>{UNITS[u][lang]}</option>))}
              </select>
            </div>
          </div>
          {error && <div className="hz-error-text">{error}</div>}
          <button className="hz-btn hz-btn-primary" type="submit" disabled={busy}>{busy ? t.submitting : t.addProductBtn}</button>
        </form>
      )}

      {vendorProducts.length === 0 ? (
        <div className="hz-empty"><Boxes size={28} strokeWidth={1.4} /><p>{t.noProducts}</p></div>
      ) : (
        <div className="hz-vendor-product-list">
          {vendorProducts.map((p) => {
            const cat = categories.find((c) => c.id === p.cat);
            const Icon = cat ? CATEGORY_ICONS[cat.icon] || Package : Package;
            return (
              <div className="hz-vendor-product-row" key={p.id}>
                <div className={"hz-card-tile hz-vp-tile tone-" + (cat ? cat.tone : "ink")}><Icon size={20} strokeWidth={1.7} /></div>
                <div className="hz-vp-info">
                  <div className="hz-vp-name">{p.name[lang]}</div>
                  <div className="hz-vp-cat">{cat ? cat.name[lang] : p.cat}</div>
                </div>
                <div className="hz-vp-field"><label>{t.productPriceField}</label>
                  <input type="number" className="hz-vp-input" value={p.price} onChange={(e) => updateProduct(p.id, { price: Number(e.target.value) || 0 })} />
                </div>
                <div className="hz-vp-field"><label>{t.productMoqField}</label>
                  <input type="number" className="hz-vp-input" value={p.moq} onChange={(e) => updateProduct(p.id, { moq: Number(e.target.value) || 1 })} />
                </div>
                <span className={"hz-status-badge " + (p.hidden ? "hz-status-hidden" : "hz-status-live")}>{p.hidden ? t.statusHidden : t.statusLive}</span>
                <div className="hz-vp-actions">
                  <button className="hz-icon-btn" title={p.hidden ? t.showProduct : t.hideProduct} onClick={() => updateProduct(p.id, { hidden: !p.hidden })}>
                    {p.hidden ? <Eye size={15} /> : <EyeOff size={15} />}
                  </button>
                  <button className="hz-icon-btn hz-icon-btn-danger" title={t.deleteProduct} onClick={() => removeProduct(p.id)}><Trash2 size={15} /></button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ======================================================================
   FOOTER
====================================================================== */
function Footer({ t, go, mode, setMode }) {
  return (
    <footer className="hz-footer">
      <div className="hz-footer-inner">
        <div className="hz-footer-brand">
          <div className="hz-logo-mark hz-footer-mark"><Truck size={16} /></div>
          <div><div className="hz-logo-name">{t.brand}</div><div className="hz-footer-tag">{t.footerTag}</div></div>
        </div>
        <div className="hz-footer-col">
          <div className="hz-footer-head">{t.footerCatalog}</div>
          <button onClick={() => { setMode("buyer"); go("catalog"); }}>{t.navCatalog}</button>
          <button onClick={() => { setMode("buyer"); go("catalog"); }}>{t.navSuppliers}</button>
          <button onClick={() => { setMode("buyer"); go("orders"); }}>{t.navOrders}</button>
        </div>
        <div className="hz-footer-col">
          <div className="hz-footer-head">{t.footerCompany}</div>
          <button onClick={() => setMode("vendor")}><Store size={12} /> {t.heroCta2}</button>
          <span><Phone size={12} /> +998 71 200 00 00</span>
        </div>
      </div>
      <div className="hz-footer-bottom">{t.footerRights}</div>
    </footer>
  );
}

/* ======================================================================
   STYLES
====================================================================== */
function Style() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

      .hz-app {
        --ink: #1B2A4A; --ink-2: #2A3D63; --paper: #EDEAE0; --paper-2: #F7F5EF;
        --saffron: #D98E2B; --pomegranate: #A63D40; --olive: #74824A; --charcoal: #262220;
        --line: rgba(27,42,74,0.14); --line-strong: rgba(27,42,74,0.28);
        font-family: 'Inter', sans-serif; color: var(--charcoal); background: var(--paper);
        background-image: linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px);
        background-size: 100% 100%, 100% 100%; min-height: 100vh; position: relative;
      }
      .hz-app * { box-sizing: border-box; }
      .hz-app button { font-family: inherit; cursor: pointer; background: none; border: none; color: inherit; }
      .hz-app input, .hz-app textarea, .hz-app select { font-family: inherit; }
      .hz-mono { font-family: 'JetBrains Mono', monospace; }
      .hz-spin { animation: hz-spin 0.9s linear infinite; }
      @keyframes hz-spin { to { transform: rotate(360deg); } }

      .hz-eyebrow { font-family: 'JetBrains Mono', monospace; font-size: 11.5px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--saffron); font-weight: 600; margin-bottom: 8px; }
      .hz-h1 { font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: clamp(28px, 4.4vw, 46px); line-height: 1.08; letter-spacing: -0.01em; margin: 0; }
      .hz-h2 { font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: clamp(22px, 3vw, 30px); line-height: 1.15; margin: 0; }

      .hz-header { position: sticky; top: 0; z-index: 40; background: rgba(237,234,224,0.92); backdrop-filter: blur(10px); border-bottom: 1px solid var(--line-strong); }
      .hz-header-inner { max-width: 1240px; margin: 0 auto; padding: 14px 24px; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
      .hz-logo { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
      .hz-logo-mark { width: 36px; height: 36px; border-radius: 8px; background: var(--ink); color: var(--paper-2); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
      .hz-logo-text { display: flex; flex-direction: column; align-items: flex-start; line-height: 1.1; }
      .hz-logo-name { font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 17px; color: var(--ink); }
      .hz-logo-tag { font-size: 10.5px; color: var(--saffron); font-weight: 600; letter-spacing: 0.04em; }
      .hz-nav-desktop { display: flex; gap: 4px; align-items: center; }
      .hz-nav-link { padding: 8px 14px; border-radius: 7px; font-size: 14.5px; font-weight: 500; color: var(--ink-2); transition: background 0.15s; }
      .hz-nav-link:hover { background: rgba(27,42,74,0.07); }
      .hz-nav-vendor-label { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 700; color: var(--ink-2); }
      .hz-header-actions { display: flex; align-items: center; gap: 6px; position: relative; flex-wrap: wrap; justify-content: flex-end; }
      .hz-mode-toggle { display: flex; border: 1px solid var(--line-strong); border-radius: 8px; padding: 2px; background: var(--paper-2); }
      .hz-mode-opt { display: flex; align-items: center; gap: 5px; padding: 6px 10px; border-radius: 6px; font-size: 12.5px; font-weight: 600; color: var(--ink-2); }
      .hz-mode-opt.is-active { background: var(--ink); color: var(--paper-2); }
      .hz-account-btn { display: flex; align-items: center; gap: 5px; padding: 7px 11px; border-radius: 7px; font-size: 12.5px; font-weight: 600; color: var(--ink-2); border: 1px solid var(--line-strong); white-space: nowrap; }
      .hz-account-btn:hover { border-color: var(--ink); }
      .hz-lang { position: relative; }
      .hz-lang-btn { display: flex; align-items: center; gap: 5px; padding: 8px 10px; border-radius: 7px; font-size: 13px; font-weight: 600; color: var(--ink-2); border: 1px solid var(--line-strong); }
      .hz-lang-menu { position: absolute; top: 42px; right: 0; background: var(--paper-2); border: 1px solid var(--line-strong); border-radius: 8px; overflow: hidden; box-shadow: 0 8px 24px rgba(27,42,74,0.16); min-width: 84px; z-index: 5; }
      .hz-lang-opt { display: block; width: 100%; padding: 9px 14px; text-align: left; font-size: 13px; font-weight: 600; }
      .hz-lang-opt:hover { background: rgba(27,42,74,0.06); }
      .hz-lang-opt.is-active { color: var(--saffron); }
      .hz-cart-btn { position: relative; width: 38px; height: 38px; border-radius: 8px; border: 1px solid var(--line-strong); display: flex; align-items: center; justify-content: center; color: var(--ink); }
      .hz-cart-badge { position: absolute; top: -6px; right: -6px; background: var(--pomegranate); color: #fff; font-size: 10.5px; font-weight: 700; min-width: 17px; height: 17px; border-radius: 9px; display: flex; align-items: center; justify-content: center; padding: 0 4px; font-family: 'JetBrains Mono', monospace; }
      .hz-burger { display: none; width: 38px; height: 38px; align-items: center; justify-content: center; }
      .hz-nav-mobile { display: none; }
      .hz-api-dot-btn { position: relative; border: 1px solid var(--line-strong); }
      .hz-api-dot { position: absolute; top: 4px; right: 4px; width: 7px; height: 7px; border-radius: 50%; background: var(--line-strong); }
      .hz-api-dot.is-ok { background: var(--olive); }
      .hz-api-dot.is-error { background: var(--pomegranate); }

      @media (max-width: 1000px) {
        .hz-nav-desktop { display: none; } .hz-burger { display: flex; }
        .hz-nav-mobile { display: flex; flex-direction: column; padding: 6px 24px 16px; gap: 2px; border-top: 1px solid var(--line); }
        .hz-nav-mobile button { text-align: left; padding: 10px 6px; font-size: 15px; font-weight: 500; border-bottom: 1px solid var(--line); }
        .hz-mode-toggle { transform: scale(0.94); }
      }
      @media (max-width: 640px) { .hz-mode-opt span, .hz-account-btn span { display: none; } }

      .hz-btn { display: inline-flex; align-items: center; justify-content: center; gap: 7px; padding: 12px 20px; border-radius: 8px; font-size: 14.5px; font-weight: 600; transition: transform 0.12s, opacity 0.12s; }
      .hz-btn:active { transform: scale(0.98); }
      .hz-btn-primary { background: var(--ink); color: var(--paper-2); }
      .hz-btn-primary:hover { background: var(--ink-2); }
      .hz-btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
      .hz-btn-ghost { border: 1.5px solid var(--line-strong); color: var(--ink); }
      .hz-btn-ghost:hover { border-color: var(--ink); }
      .hz-btn-full { width: 100%; }
      .hz-btn-sm { padding: 8px 14px; font-size: 13px; }
      .hz-chip { display: inline-flex; align-items: center; gap: 6px; padding: 6px 11px; border-radius: 100px; background: rgba(27,42,74,0.07); font-size: 12px; font-weight: 600; color: var(--ink-2); }
      .hz-link-btn { display: inline-flex; align-items: center; gap: 4px; font-size: 13.5px; font-weight: 600; color: var(--ink); }
      .hz-inline-link { color: var(--ink); font-weight: 700; text-decoration: underline; }
      .hz-back { display: inline-flex; align-items: center; gap: 6px; font-size: 13.5px; font-weight: 600; color: var(--ink-2); margin-bottom: 22px; }
      .hz-back:hover { color: var(--ink); }
      .hz-error-text { font-size: 13px; font-weight: 600; color: var(--pomegranate); background: rgba(166,61,64,0.08); border-radius: 8px; padding: 10px 12px; }
      .hz-guest-note { font-size: 13px; color: var(--ink-2); margin: -8px 0 20px; }

      .hz-boot-screen { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 100px 24px; color: var(--ink-2); }

      .hz-api-banner { position: sticky; top: 65px; z-index: 30; display: flex; align-items: center; gap: 10px; background: var(--pomegranate); color: #fff; padding: 9px 24px; font-size: 13px; font-weight: 600; flex-wrap: wrap; }
      .hz-api-banner-btn { display: inline-flex; align-items: center; gap: 5px; background: rgba(255,255,255,0.18); padding: 5px 10px; border-radius: 6px; font-size: 12px; }
      .hz-api-banner-btn:hover { background: rgba(255,255,255,0.28); }

      .hz-modal-overlay { position: fixed; inset: 0; background: rgba(27,42,74,0.4); z-index: 60; display: flex; align-items: center; justify-content: center; padding: 20px; }
      .hz-modal { background: var(--paper-2); border-radius: 14px; padding: 24px; width: 100%; max-width: 420px; max-height: 88vh; overflow-y: auto; }
      .hz-modal-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; }
      .hz-modal-title { display: flex; align-items: center; gap: 8px; font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 17px; }
      .hz-modal-desc { font-size: 13px; color: var(--ink-2); margin: 6px 0 16px; }
      .hz-modal-form { display: flex; flex-direction: column; gap: 14px; margin-top: 14px; }
      .hz-modal-switch { display: block; margin: 16px auto 0; font-size: 12.5px; font-weight: 600; color: var(--ink-2); text-decoration: underline; }

      .hz-hero { max-width: 1200px; margin: 0 auto; padding: 48px 24px 20px; }
      .hz-hero-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 48px; align-items: center; }
      .hz-hero-sub { font-size: 16px; line-height: 1.6; color: var(--ink-2); max-width: 46ch; margin: 16px 0 26px; }
      .hz-hero-actions { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 22px; }
      .hz-hero-badges { display: flex; gap: 8px; flex-wrap: wrap; }
      .hz-hero-manifest { display: flex; justify-content: center; }
      .hz-manifest-card { background: var(--paper-2); border: 1px solid var(--line-strong); border-radius: 14px; padding: 20px; width: 100%; max-width: 340px; box-shadow: 0 20px 50px rgba(27,42,74,0.14); transform: rotate(1.2deg); }
      .hz-manifest-head { display: flex; justify-content: space-between; align-items: center; font-family: 'JetBrains Mono', monospace; font-size: 11.5px; font-weight: 600; color: var(--ink-2); padding-bottom: 12px; border-bottom: 1.5px dashed var(--line-strong); margin-bottom: 12px; }
      .hz-manifest-draft { background: var(--saffron); color: #fff; padding: 2px 8px; border-radius: 4px; letter-spacing: 0.06em; }
      .hz-manifest-rows { display: flex; flex-direction: column; gap: 10px; }
      .hz-manifest-row { display: flex; align-items: center; gap: 8px; font-size: 13px; }
      .hz-manifest-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--olive); flex-shrink: 0; }
      .hz-manifest-name { flex: 1; color: var(--charcoal); }
      .hz-manifest-qty { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--ink-2); }
      .hz-manifest-foot { display: flex; justify-content: space-between; align-items: center; margin-top: 16px; padding-top: 14px; border-top: 1.5px dashed var(--line-strong); font-size: 13px; font-weight: 700; }
      @media (max-width: 860px) { .hz-hero-grid { grid-template-columns: 1fr; } .hz-hero-manifest { order: -1; margin-bottom: 8px; } .hz-manifest-card { max-width: 100%; transform: none; } }

      .hz-stats { background: var(--ink); margin: 40px 0; }
      .hz-stats-inner { max-width: 1200px; margin: 0 auto; padding: 26px 24px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
      .hz-stat { display: flex; flex-direction: column; gap: 3px; color: var(--paper-2); }
      .hz-stat-num { font-size: 24px; font-weight: 600; color: var(--saffron); }
      .hz-stat-label { font-size: 12.5px; color: rgba(247,245,239,0.7); }
      @media (max-width: 640px) { .hz-stats-inner { grid-template-columns: repeat(2, 1fr); } }

      .hz-section { max-width: 1200px; margin: 0 auto; padding: 40px 24px; }
      .hz-section-head { margin-bottom: 24px; }
      .hz-section-head-row { display: flex; justify-content: space-between; align-items: flex-end; }
      .hz-section-sub { color: var(--ink-2); font-size: 14.5px; margin-top: 6px; }

      .hz-zone-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
      .hz-zone { display: flex; flex-direction: column; align-items: flex-start; gap: 10px; padding: 20px 18px; border-radius: 12px; border: 1px solid var(--line-strong); background: var(--paper-2); text-align: left; position: relative; transition: transform 0.14s, box-shadow 0.14s; }
      .hz-zone:hover { transform: translateY(-3px); box-shadow: 0 12px 28px rgba(27,42,74,0.14); }
      .hz-zone-num { font-family: 'JetBrains Mono', monospace; font-size: 10.5px; font-weight: 600; letter-spacing: 0.08em; color: var(--ink-2); opacity: 0.65; }
      .hz-zone-icon { width: 42px; height: 42px; border-radius: 9px; display: flex; align-items: center; justify-content: center; }
      .hz-zone-name { font-weight: 600; font-size: 14.5px; line-height: 1.25; }
      .hz-zone-arrow { position: absolute; top: 18px; right: 16px; color: var(--line-strong); }
      @media (max-width: 900px) { .hz-zone-grid { grid-template-columns: repeat(2, 1fr); } }

      .tone-olive .hz-zone-icon, .hz-card-tile.tone-olive, .hz-product-visual.tone-olive { background: rgba(116,130,74,0.16); color: var(--olive); }
      .tone-pomegranate .hz-zone-icon, .hz-card-tile.tone-pomegranate, .hz-product-visual.tone-pomegranate { background: rgba(166,61,64,0.14); color: var(--pomegranate); }
      .tone-saffron .hz-zone-icon, .hz-card-tile.tone-saffron, .hz-product-visual.tone-saffron { background: rgba(217,142,43,0.16); color: var(--saffron); }
      .tone-ink .hz-zone-icon, .hz-card-tile.tone-ink, .hz-product-visual.tone-ink { background: rgba(27,42,74,0.12); color: var(--ink); }
      .tone-charcoal .hz-zone-icon, .hz-card-tile.tone-charcoal, .hz-product-visual.tone-charcoal { background: rgba(38,34,32,0.10); color: var(--charcoal); }

      .hz-product-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
      @media (max-width: 980px) { .hz-product-grid { grid-template-columns: repeat(2, 1fr); } }
      @media (max-width: 520px) { .hz-product-grid { grid-template-columns: 1fr; } }

      .hz-card { background: var(--paper-2); border: 1px solid var(--line-strong); border-radius: 12px; padding: 14px; display: flex; flex-direction: column; gap: 10px; text-align: left; transition: box-shadow 0.15s, transform 0.15s; }
      .hz-card:hover { box-shadow: 0 10px 24px rgba(27,42,74,0.12); transform: translateY(-2px); }
      .hz-card-tile { width: 100%; height: 92px; border-radius: 9px; display: flex; align-items: center; justify-content: center; }
      .hz-card-body { display: flex; flex-direction: column; gap: 4px; flex: 1; }
      .hz-card-sup { display: inline-flex; align-items: center; gap: 3px; font-size: 11px; font-weight: 600; color: var(--ink-2); opacity: 0.85; align-self: flex-start; }
      .hz-verified-mini { color: var(--olive); }
      .hz-card-name { font-weight: 600; font-size: 14px; line-height: 1.3; }
      .hz-card-meta { display: flex; align-items: baseline; gap: 4px; margin-top: 2px; }
      .hz-card-price { font-size: 14.5px; font-weight: 700; color: var(--ink); }
      .hz-card-unit { font-size: 11.5px; color: var(--ink-2); }
      .hz-card-moq { font-size: 11px; color: var(--ink-2); opacity: 0.8; }
      .hz-add-btn { display: flex; align-items: center; justify-content: center; gap: 6px; padding: 9px; border-radius: 7px; background: var(--ink); color: var(--paper-2); font-size: 12.5px; font-weight: 600; }
      .hz-add-btn:hover { background: var(--ink-2); }
      .hz-add-btn.is-added { background: var(--olive); }

      .hz-supplier-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
      @media (max-width: 900px) { .hz-supplier-grid { grid-template-columns: 1fr; } }
      .hz-sup-card { background: var(--paper-2); border: 1px solid var(--line-strong); border-radius: 12px; padding: 18px; text-align: left; display: flex; flex-direction: column; gap: 8px; transition: box-shadow 0.15s, transform 0.15s; }
      .hz-sup-card:hover { box-shadow: 0 10px 24px rgba(27,42,74,0.12); transform: translateY(-2px); }
      .hz-sup-top { display: flex; justify-content: space-between; align-items: center; }
      .hz-sup-avatar { width: 40px; height: 40px; border-radius: 9px; background: rgba(27,42,74,0.08); display: flex; align-items: center; justify-content: center; color: var(--ink); }
      .hz-verified-badge { display: inline-flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 700; color: var(--olive); background: rgba(116,130,74,0.14); padding: 3px 9px; border-radius: 100px; }
      .hz-sup-name { font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 16px; }
      .hz-sup-city { display: flex; align-items: center; gap: 4px; font-size: 12.5px; color: var(--ink-2); }
      .hz-sup-desc { font-size: 13px; color: var(--ink-2); line-height: 1.5; margin: 2px 0 6px; }
      .hz-sup-foot { display: flex; justify-content: space-between; align-items: center; font-size: 11.5px; color: var(--ink-2); border-top: 1px solid var(--line); padding-top: 10px; }
      .hz-sup-rating { display: flex; align-items: center; gap: 4px; font-weight: 700; color: var(--charcoal); }
      .hz-star { fill: var(--saffron); color: var(--saffron); }

      .hz-search-row { margin-bottom: 22px; }
      .hz-search-box { display: flex; align-items: center; gap: 10px; background: var(--paper-2); border: 1.5px solid var(--line-strong); border-radius: 10px; padding: 12px 16px; max-width: 520px; color: var(--ink-2); }
      .hz-search-box input { border: none; outline: none; background: none; flex: 1; font-size: 14.5px; color: var(--charcoal); }
      .hz-catalog-layout { display: grid; grid-template-columns: 220px 1fr; gap: 32px; align-items: start; }
      @media (max-width: 800px) { .hz-catalog-layout { grid-template-columns: 1fr; } }
      .hz-filters { display: flex; flex-direction: column; gap: 22px; position: sticky; top: 90px; }
      .hz-filter-group { display: flex; flex-direction: column; gap: 3px; }
      .hz-filter-label { display: flex; align-items: center; gap: 6px; font-size: 11.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--ink-2); margin-bottom: 6px; }
      .hz-filter-opt { text-align: left; padding: 7px 10px; border-radius: 7px; font-size: 13.5px; color: var(--ink-2); }
      .hz-filter-opt:hover { background: rgba(27,42,74,0.06); }
      .hz-filter-opt.is-active { background: var(--ink); color: var(--paper-2); font-weight: 600; }
      .hz-filter-reset { text-align: left; font-size: 12.5px; font-weight: 600; color: var(--pomegranate); }
      .hz-empty { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 8px; padding: 60px 20px; color: var(--ink-2); }
      .hz-empty-title { font-weight: 700; font-size: 16px; color: var(--charcoal); margin-top: 4px; }
      .hz-empty-desc { font-size: 13.5px; max-width: 32ch; margin-bottom: 6px; }

      .hz-product-layout { display: grid; grid-template-columns: 380px 1fr; gap: 40px; }
      @media (max-width: 800px) { .hz-product-layout { grid-template-columns: 1fr; } }
      .hz-product-visual { width: 100%; aspect-ratio: 1; border-radius: 16px; display: flex; align-items: center; justify-content: center; }
      .hz-product-sup { font-size: 13px; }
      .hz-product-title { margin: 8px 0 6px; }
      .hz-product-cat { display: flex; align-items: center; gap: 6px; font-size: 13px; color: var(--ink-2); margin-bottom: 20px; }
      .hz-spec-card { background: var(--paper-2); border: 1px solid var(--line-strong); border-radius: 12px; padding: 4px 18px; margin-bottom: 22px; }
      .hz-spec-row { display: flex; justify-content: space-between; align-items: center; padding: 13px 0; font-size: 14px; color: var(--ink-2); border-bottom: 1px solid var(--line); }
      .hz-spec-row:last-child { border-bottom: none; }
      .hz-spec-price { font-size: 17px; font-weight: 700; color: var(--ink); }
      .hz-qty-row { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; }
      .hz-stepper { display: flex; align-items: center; gap: 14px; border: 1.5px solid var(--line-strong); border-radius: 8px; padding: 8px 16px; }
      .hz-stepper button { width: 22px; height: 22px; display: flex; align-items: center; justify-content: center; border-radius: 5px; background: rgba(27,42,74,0.08); }
      .hz-stepper button:hover { background: rgba(27,42,74,0.16); }
      .hz-stepper-sm { padding: 4px 8px; gap: 8px; }
      .hz-stepper-sm button { width: 18px; height: 18px; }
      .hz-in-cart-hint { display: flex; align-items: center; gap: 6px; margin-top: 12px; font-size: 13px; font-weight: 600; color: var(--olive); }

      .hz-vendor-head { display: flex; gap: 18px; margin-bottom: 22px; align-items: flex-start; }
      .hz-vendor-avatar { width: 62px; height: 62px; border-radius: 12px; background: rgba(27,42,74,0.09); display: flex; align-items: center; justify-content: center; color: var(--ink); flex-shrink: 0; }
      .hz-vendor-name-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
      .hz-vendor-meta { display: flex; gap: 16px; margin: 8px 0; font-size: 13.5px; color: var(--ink-2); }
      .hz-vendor-meta span { display: flex; align-items: center; gap: 5px; }
      .hz-vendor-cats { display: flex; gap: 6px; flex-wrap: wrap; }
      .hz-vendor-about { background: var(--paper-2); border: 1px solid var(--line-strong); border-radius: 12px; padding: 18px 20px; margin: 8px 0 32px; }
      .hz-vendor-about p { font-size: 14px; line-height: 1.6; color: var(--ink-2); margin: 4px 0 0; }

      .hz-overlay { position: fixed; inset: 0; background: rgba(27,42,74,0.35); z-index: 50; opacity: 0; pointer-events: none; transition: opacity 0.2s; }
      .hz-overlay.is-open { opacity: 1; pointer-events: auto; }
      .hz-drawer { position: fixed; top: 0; right: 0; height: 100%; width: 400px; max-width: 92vw; background: var(--paper-2); z-index: 51; display: flex; flex-direction: column; transform: translateX(100%); transition: transform 0.25s ease; box-shadow: -12px 0 40px rgba(27,42,74,0.2); }
      .hz-drawer.is-open { transform: translateX(0); }
      .hz-drawer-head { display: flex; justify-content: space-between; align-items: flex-start; padding: 20px 20px 16px; border-bottom: 1.5px dashed var(--line-strong); }
      .hz-drawer-title { font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 19px; }
      .hz-icon-btn { width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; border-radius: 7px; }
      .hz-icon-btn:hover { background: rgba(27,42,74,0.08); }
      .hz-icon-btn-danger:hover { background: rgba(166,61,64,0.12); color: var(--pomegranate); }
      .hz-drawer-lines { flex: 1; overflow-y: auto; padding: 14px 20px; display: flex; flex-direction: column; gap: 14px; }
      .hz-line { padding-bottom: 14px; border-bottom: 1px solid var(--line); }
      .hz-line-info { display: flex; flex-direction: column; gap: 2px; margin-bottom: 8px; }
      .hz-line-name { text-align: left; font-weight: 600; font-size: 13.5px; }
      .hz-line-sup { font-size: 11px; color: var(--ink-2); }
      .hz-line-controls { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
      .hz-line-price { font-size: 13px; font-weight: 700; }
      .hz-line-remove { color: var(--pomegranate); width: 26px; height: 26px; display: flex; align-items: center; justify-content: center; border-radius: 6px; }
      .hz-line-remove:hover { background: rgba(166,61,64,0.1); }
      .hz-drawer-empty { padding: 40px 24px; }
      .hz-drawer-foot { padding: 16px 20px 20px; border-top: 1.5px dashed var(--line-strong); }
      .hz-drawer-total { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 14px; font-size: 13px; color: var(--ink-2); }
      .hz-drawer-total-num { font-size: 18px; font-weight: 700; color: var(--charcoal); }

      .hz-checkout-layout { display: grid; grid-template-columns: 1.3fr 0.9fr; gap: 32px; align-items: start; }
      @media (max-width: 860px) { .hz-checkout-layout { grid-template-columns: 1fr; } }
      .hz-form { background: var(--paper-2); border: 1px solid var(--line-strong); border-radius: 14px; padding: 26px; display: flex; flex-direction: column; gap: 16px; }
      .hz-form-row { display: flex; flex-direction: column; gap: 6px; }
      .hz-form-row label { font-size: 12.5px; font-weight: 600; color: var(--ink-2); }
      .hz-form-row input, .hz-form-row textarea, .hz-form-row select { border: 1.5px solid var(--line-strong); border-radius: 8px; padding: 11px 13px; font-size: 14px; outline: none; background: var(--paper); resize: vertical; }
      .hz-form-row input:focus, .hz-form-row textarea:focus, .hz-form-row select:focus { border-color: var(--ink); }
      .hz-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
      .hz-form-grid-3 { grid-template-columns: 1fr 1fr 1fr; }
      @media (max-width: 520px) { .hz-form-grid, .hz-form-grid-3 { grid-template-columns: 1fr; } }
      .hz-required-hint { font-size: 11.5px; color: var(--ink-2); opacity: 0.75; margin: -6px 0 2px; }
      .hz-summary-card { background: var(--paper-2); border: 1px solid var(--line-strong); border-radius: 14px; padding: 22px; position: sticky; top: 90px; }
      .hz-summary-lines { display: flex; flex-direction: column; gap: 10px; margin: 14px 0; max-height: 320px; overflow-y: auto; }
      .hz-summary-line { display: flex; justify-content: space-between; gap: 10px; font-size: 13px; }
      .hz-summary-qty { color: var(--ink-2); }
      .hz-summary-total { display: flex; justify-content: space-between; font-weight: 700; font-size: 15px; padding-top: 14px; border-top: 1.5px dashed var(--line-strong); }

      .hz-payment-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
      @media (max-width: 480px) { .hz-payment-grid { grid-template-columns: 1fr; } }
      .hz-payment-opt { display: flex; align-items: center; gap: 10px; padding: 12px 14px; border: 1.5px solid var(--line-strong); border-radius: 9px; font-size: 13.5px; font-weight: 600; color: var(--ink-2); background: var(--paper); text-align: left; }
      .hz-payment-opt:hover { border-color: var(--ink-2); }
      .hz-payment-opt.is-active { border-color: var(--ink); background: rgba(27,42,74,0.06); color: var(--ink); }

      .hz-confirm { display: flex; justify-content: center; }
      .hz-confirm-card { max-width: 460px; text-align: center; background: var(--paper-2); border: 1px solid var(--line-strong); border-radius: 16px; padding: 40px 32px; }
      .hz-confirm-icon { width: 54px; height: 54px; border-radius: 50%; background: var(--olive); color: #fff; display: flex; align-items: center; justify-content: center; margin: 0 auto 18px; }
      .hz-confirm-num { display: flex; flex-direction: column; gap: 4px; margin: 16px 0; font-size: 13px; color: var(--ink-2); }
      .hz-confirm-num-val { font-size: 20px; font-weight: 700; color: var(--ink); }
      .hz-confirm-payment { display: flex; align-items: center; justify-content: center; gap: 6px; font-size: 12.5px; color: var(--ink-2); margin-bottom: 10px; }
      .hz-confirm-desc { font-size: 14px; color: var(--ink-2); line-height: 1.6; margin-bottom: 24px; }
      .hz-confirm-actions { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; }

      .hz-orders-list { display: flex; flex-direction: column; gap: 12px; }
      .hz-order-card { background: var(--paper-2); border: 1px solid var(--line-strong); border-radius: 12px; padding: 16px 18px; }
      .hz-order-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px; }
      .hz-order-num { font-weight: 700; font-size: 14px; }
      .hz-order-date { font-size: 12px; color: var(--ink-2); margin-top: 2px; }
      .hz-status-badge { font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 100px; white-space: nowrap; }
      .hz-status-new { background: rgba(217,142,43,0.16); color: var(--saffron); }
      .hz-status-confirmed { background: rgba(27,42,74,0.12); color: var(--ink); }
      .hz-status-shipped { background: rgba(42,61,99,0.16); color: var(--ink-2); }
      .hz-status-delivered { background: rgba(116,130,74,0.16); color: var(--olive); }
      .hz-status-live { background: rgba(116,130,74,0.16); color: var(--olive); }
      .hz-status-hidden { background: rgba(38,34,32,0.10); color: var(--charcoal); opacity: 0.7; }
      .hz-order-items { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 10px; }
      .hz-order-item { font-size: 11.5px; background: rgba(27,42,74,0.06); padding: 4px 9px; border-radius: 100px; color: var(--ink-2); }
      .hz-order-more { background: rgba(27,42,74,0.11); font-weight: 600; }
      .hz-order-bottom { display: flex; justify-content: space-between; align-items: center; font-size: 12.5px; color: var(--ink-2); padding-top: 10px; border-top: 1px solid var(--line); }
      .hz-order-total { font-weight: 700; font-size: 14px; color: var(--charcoal); }

      .hz-dash-head { display: flex; gap: 16px; align-items: flex-start; margin-bottom: 24px; }
      .hz-dash-title { margin: 2px 0 4px; font-size: clamp(22px, 3vw, 30px); }
      .hz-dash-sub { font-size: 13.5px; color: var(--ink-2); }
      .hz-dash-tabs { display: flex; gap: 6px; border-bottom: 1.5px solid var(--line-strong); margin-bottom: 26px; }
      .hz-dash-tab { display: flex; align-items: center; gap: 6px; padding: 10px 16px; font-size: 13.5px; font-weight: 600; color: var(--ink-2); border-bottom: 2.5px solid transparent; margin-bottom: -1.5px; }
      .hz-dash-tab.is-active { color: var(--ink); border-bottom-color: var(--saffron); }
      .hz-dash-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
      @media (max-width: 800px) { .hz-dash-stats { grid-template-columns: repeat(2, 1fr); } }
      .hz-dash-stat-card { background: var(--paper-2); border: 1px solid var(--line-strong); border-radius: 12px; padding: 18px; }
      .hz-dash-stat-icon { width: 34px; height: 34px; border-radius: 8px; background: rgba(217,142,43,0.14); color: var(--saffron); display: flex; align-items: center; justify-content: center; margin-bottom: 12px; }
      .hz-dash-stat-num { font-size: 20px; font-weight: 700; }
      .hz-dash-stat-label { font-size: 12px; color: var(--ink-2); margin-top: 2px; }

      .hz-vendor-order-card { display: flex; flex-direction: column; gap: 12px; }
      .hz-vendor-order-meta { display: flex; flex-direction: column; gap: 3px; font-size: 12.5px; color: var(--ink-2); }
      .hz-vendor-order-bottom { align-items: center; }
      .hz-order-progress { padding: 4px 0; }
      .hz-progress-label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--ink-2); opacity: 0.75; margin-bottom: 10px; }
      .hz-progress-steps { display: flex; align-items: center; gap: 4px; }
      .hz-progress-step { display: flex; flex-direction: column; align-items: center; gap: 5px; flex: 1; position: relative; }
      .hz-progress-step::before { content: ""; position: absolute; top: 5px; left: -50%; width: 100%; height: 2px; background: var(--line-strong); z-index: 0; }
      .hz-progress-step:first-child::before { display: none; }
      .hz-progress-step.is-done::before { background: var(--olive); }
      .hz-progress-dot { width: 11px; height: 11px; border-radius: 50%; background: var(--line-strong); border: 2px solid var(--paper-2); z-index: 1; }
      .hz-progress-step.is-done .hz-progress-dot { background: var(--olive); }
      .hz-progress-step-label { font-size: 10.5px; color: var(--ink-2); text-align: center; }
      .hz-progress-step.is-done .hz-progress-step-label { color: var(--charcoal); font-weight: 600; }
      .hz-all-done { display: flex; align-items: center; gap: 5px; font-size: 12.5px; font-weight: 700; color: var(--olive); }

      .hz-dash-products-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; }
      .hz-add-product-form { margin-bottom: 22px; }
      .hz-vendor-product-list { display: flex; flex-direction: column; gap: 10px; }
      .hz-vendor-product-row { display: flex; align-items: center; gap: 14px; background: var(--paper-2); border: 1px solid var(--line-strong); border-radius: 10px; padding: 10px 14px; flex-wrap: wrap; }
      .hz-vp-tile { width: 40px; height: 40px; flex-shrink: 0; }
      .hz-vp-info { min-width: 140px; flex: 1; }
      .hz-vp-name { font-weight: 600; font-size: 13.5px; }
      .hz-vp-cat { font-size: 11px; color: var(--ink-2); }
      .hz-vp-field { display: flex; flex-direction: column; gap: 3px; }
      .hz-vp-field label { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; color: var(--ink-2); opacity: 0.7; }
      .hz-vp-input { width: 100px; border: 1.5px solid var(--line-strong); border-radius: 6px; padding: 6px 8px; font-size: 12.5px; font-family: 'JetBrains Mono', monospace; background: var(--paper); }
      .hz-vp-actions { display: flex; gap: 4px; }

      .hz-footer { border-top: 1px solid var(--line-strong); margin-top: 40px; }
      .hz-footer-inner { max-width: 1200px; margin: 0 auto; padding: 36px 24px; display: grid; grid-template-columns: 1.6fr 1fr 1fr; gap: 30px; }
      @media (max-width: 700px) { .hz-footer-inner { grid-template-columns: 1fr; } }
      .hz-footer-brand { display: flex; gap: 10px; align-items: flex-start; }
      .hz-footer-mark { margin-top: 2px; }
      .hz-footer-tag { font-size: 12.5px; color: var(--ink-2); margin-top: 3px; max-width: 30ch; }
      .hz-footer-col { display: flex; flex-direction: column; gap: 9px; }
      .hz-footer-head { font-size: 11.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--ink-2); margin-bottom: 4px; }
      .hz-footer-col button, .hz-footer-col span { text-align: left; font-size: 13.5px; color: var(--ink-2); display: flex; align-items: center; gap: 6px; }
      .hz-footer-col button:hover { color: var(--ink); }
      .hz-footer-bottom { text-align: center; font-size: 11.5px; color: var(--ink-2); opacity: 0.7; padding: 14px 24px 26px; }
    `}</style>
  );
}
