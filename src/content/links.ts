import type { LinkTarget } from "./types.ts";
// id is stable. reservedPath is a future route, never an automatic fallback href.
// Populate href when the destination exists or its external URL is supplied.
export const links = {
  home: { href: "/", reservedPath: "/" },
  products: { href: "/products/", reservedPath: "/products/" },
  partners: { href: "/partners/", reservedPath: "/partners/" },
  insights: { href: "/insights/", reservedPath: "/insights/" },
  contact: { href: "/contact/", reservedPath: "/contact/" },
  // Owner's reference store URL returns 404; await a working destination.
  storeLocations: { href: null, reservedPath: null },
  productCollections: { href: "/products/#product-collections-title", reservedPath: null },
  insightTopics: { href: "/insights/#insight-topics-title", reservedPath: null },
  contactMap: {
    // Exact embed from the owner's Contact reference, retrieved 2026-11-11.
    href: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14900.98386107814!2d105.8271891!3d20.9827753!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135acf5bb5fe715%3A0x4d130c911c35de5f!2zQ8O0bmcgdHkgY-G7lSBwaOG6p24ga2luaCBkb2FuaCBjaOG6vyBiaeG6v24gbsO0bmcgc-G6o24gQuG6o28gTWluaA!5e0!3m2!1svi!2s!4v1726229042460!5m2!1svi!2s",
    reservedPath: null,
  },
  order: { href: "/contact/", reservedPath: "/order/" },
  requestQuote: { href: "/partners/#partner-inquiry", reservedPath: null },
  insightFeaturedStory: { href: null, reservedPath: null },
  insightHeritage: {
    href: "https://vcci.com.vn/tin-tuc/bao-minh-dua-thuong-hieu-gao-viet-vuon-tam-quoc-te",
    reservedPath: null,
  },
  insightSt25: {
    href: "https://gaobaominh.vn/han-hoan-chi-minh-hai-phong-voi-mot-mua-lua-st25-ruong-ruoi-dai-thang",
    reservedPath: null,
  },
  insightDongPhu: {
    href: "https://tienphong.vn/ha-noi-day-manh-chuoi-gia-tri-gao-huu-co-dong-phu-post1852496.tpo",
    reservedPath: null,
  },
  insightIndonesia: {
    href: "https://gaobaominh.vn/gui-tinh-yeu-nong-san-viet-den-indonesia-gao-bao-minh-cung-tai-nang-tre-ngoai-giao-tai-jakarta",
    reservedPath: null,
  },
  insightFoodSafety: {
    href: "https://gaobaominh.vn/gao-bao-minh-tham-gia-hoi-thao-chuyen-doi-so-trong-an-toan-thuc-pham-thu-do-2026",
    reservedPath: null,
  },
  insightQueenRice: {
    href: "https://gaobaominh.vn/bo-suu-tap-queen-rice-tinh-hoa-tu-hanh-trinh-gieo-tam-vao-hat-gao-bao-minh",
    reservedPath: null,
  },
  orderQueen: { href: "/contact/", reservedPath: null },
  orderLuxury: { href: "/contact/", reservedPath: null },
  orderHighQuality: { href: "/contact/", reservedPath: null },
  orderAroma: { href: "/contact/", reservedPath: null },
  orderOcop: { href: "/contact/", reservedPath: null },
  riceOrigins: { href: "/rice-origins/", reservedPath: "/rice-origins/" },
  quality: { href: null, reservedPath: "/quality/" },
  productSt25: {
    href: "/products/#product-profile-st25",
    reservedPath: "/products/st25-ruong-ruoi/",
  },
  productSengCu: {
    href: "/products/#product-profile-seng-cu",
    reservedPath: "/products/seng-cu-khoang/",
  },
  originHaiPhong: { href: null, reservedPath: "/rice-origins/hai-phong/" },
  originLaoCai: { href: null, reservedPath: "/rice-origins/lao-cai/" },
  originDienBien: { href: null, reservedPath: "/rice-origins/dien-bien/" },
  originDongPhu: { href: null, reservedPath: "/rice-origins/dong-phu/" },
  storyHeritage: {
    href: "https://vcci.com.vn/tin-tuc/bao-minh-dua-thuong-hieu-gao-viet-vuon-tam-quoc-te",
    reservedPath: "/insights/thirty-years/",
  },
  storySt25: {
    href: "https://gaobaominh.vn/han-hoan-chi-minh-hai-phong-voi-mot-mua-lua-st25-ruong-ruoi-dai-thang",
    reservedPath: "/insights/st25-ruong-ruoi/",
  },
  storyDongPhu: {
    href: "https://tienphong.vn/ha-noi-day-manh-chuoi-gia-tri-gao-huu-co-dong-phu-post1852496.tpo",
    reservedPath: "/insights/dong-phu/",
  },
  languageEn: { href: null, reservedPath: null },
  languageSe: { href: null, reservedPath: null },
  policy1: { href: null, reservedPath: null },
  policy2: { href: null, reservedPath: null },
  policy3: { href: null, reservedPath: null },
  policy4: { href: null, reservedPath: null },
  facebook: { href: "https://www.facebook.com/baominhrice/", reservedPath: null },
  shopee: { href: "https://shopee.vn/baominh060723", reservedPath: null },
  lazada: { href: "https://www.lazada.vn/#?", reservedPath: null },
  instagram: { href: null, reservedPath: null },
  tiktok: {
    href: "https://www.tiktok.com/@nongsanbaominh.official?is_from_webapp=1&sender_device=pc",
    reservedPath: null,
  },
  phone: { href: null, reservedPath: null },
  customerCare: { href: null, reservedPath: null },
  email: { href: null, reservedPath: null },
} satisfies Record<string, LinkTarget>;
