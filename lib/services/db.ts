"use client";

import { createCollection } from "@/lib/services/storage";
import { STORAGE_KEYS } from "@/lib/configs/storage-keys";
import * as seed from "@/lib/data/seed";
import type {
  Product,
  Category,
  Subcategory,
  Shop,
  Store,
  Employee,
  User,
  Order,
  Payment,
  Commission,
  AccountingEntry,
  Payout,
  POSSale,
  Promotion,
  Review,
  AppNotification,
  ReturnRequest,
  Dispute,
  StockEntry,
} from "@/lib/types";

export const productsDb = createCollection<Product>(STORAGE_KEYS.products, seed.PRODUCTS);
export const categoriesDb = createCollection<Category>(STORAGE_KEYS.categories, seed.CATEGORIES);
export const subcategoriesDb = createCollection<Subcategory>(STORAGE_KEYS.subcategories, seed.SUBCATEGORIES);
export const shopsDb = createCollection<Shop>(STORAGE_KEYS.shops, seed.SHOPS);
export const storesDb = createCollection<Store>(STORAGE_KEYS.stores, seed.STORES);
export const employeesDb = createCollection<Employee>(STORAGE_KEYS.employees, seed.EMPLOYEES);
export const usersDb = createCollection<User>(STORAGE_KEYS.users, seed.USERS);
export const ordersDb = createCollection<Order>(STORAGE_KEYS.orders, seed.ORDERS);
export const paymentsDb = createCollection<Payment>(STORAGE_KEYS.payments, seed.PAYMENTS);
export const commissionsDb = createCollection<Commission>(
  STORAGE_KEYS.commissions,
  seed.COMMISSIONS,
  "boutiqueId",
);
export const accountingDb = createCollection<AccountingEntry>(STORAGE_KEYS.accounting, seed.ACCOUNTING_ENTRIES);
export const payoutsDb = createCollection<Payout>(STORAGE_KEYS.payouts, seed.PAYOUTS);
export const posSalesDb = createCollection<POSSale>(STORAGE_KEYS.posSales, seed.POS_SALES);
export const promotionsDb = createCollection<Promotion>(STORAGE_KEYS.promotions, seed.PROMOTIONS);
export const reviewsDb = createCollection<Review>(STORAGE_KEYS.reviews, seed.REVIEWS);
export const notificationsDb = createCollection<AppNotification>(STORAGE_KEYS.notifications, seed.NOTIFICATIONS);
export const returnsDb = createCollection<ReturnRequest>(STORAGE_KEYS.returns, seed.RETURNS);
export const disputesDb = createCollection<Dispute>(STORAGE_KEYS.disputes, seed.DISPUTES);

const stockCollection = createCollection<StockEntry & { id: string }>(
  STORAGE_KEYS.stockEntries,
  seed.STOCK_ENTRIES.map((s) => ({ ...s, id: `${s.produitId}__${s.magasinId}` })),
  "id",
);

export const stockDb = {
  getAll(): StockEntry[] {
    return stockCollection.getAll();
  },
  adjust(produitId: string, magasinId: string, delta: number) {
    const items = stockCollection.getAll();
    const idx = items.findIndex((i) => i.produitId === produitId && i.magasinId === magasinId);
    if (idx === -1) return;
    items[idx] = { ...items[idx], quantite: Math.max(0, items[idx].quantite + delta) };
    stockCollection.save(items);
  },
};

export function getCategoryBySlug(slug: string) {
  return categoriesDb.getAll().find((c) => c.slug === slug);
}

export function getProductBySlug(slug: string) {
  return productsDb.getAll().find((p) => p.slug === slug);
}

export function getSimilarProducts(product: Product, limit = 4) {
  return productsDb
    .getAll()
    .filter((p) => p.id !== product.id && p.categorieId === product.categorieId)
    .slice(0, limit);
}

export function searchProducts(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return productsDb
    .getAll()
    .filter((p) => p.nom.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
}
