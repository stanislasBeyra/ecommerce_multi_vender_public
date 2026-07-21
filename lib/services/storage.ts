"use client";

import { STORAGE_KEYS, SEED_VERSION } from "@/lib/configs/storage-keys";
import * as seed from "@/lib/data/seed";

function isBrowser() {
  return typeof window !== "undefined";
}

function readRaw<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeRaw<T>(key: string, value: T) {
  if (!isBrowser()) return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

function ensureSeeded() {
  if (!isBrowser()) return;
  const currentVersion = window.localStorage.getItem(STORAGE_KEYS.seedVersion);
  if (currentVersion === SEED_VERSION) return;

  writeRaw(STORAGE_KEYS.products, seed.PRODUCTS);
  writeRaw(STORAGE_KEYS.categories, seed.CATEGORIES);
  writeRaw(STORAGE_KEYS.subcategories, seed.SUBCATEGORIES);
  writeRaw(STORAGE_KEYS.shops, seed.SHOPS);
  writeRaw(STORAGE_KEYS.stores, seed.STORES);
  writeRaw(STORAGE_KEYS.employees, seed.EMPLOYEES);
  writeRaw(STORAGE_KEYS.users, seed.USERS);
  writeRaw(STORAGE_KEYS.orders, seed.ORDERS);
  writeRaw(STORAGE_KEYS.payments, seed.PAYMENTS);
  writeRaw(STORAGE_KEYS.commissions, seed.COMMISSIONS);
  writeRaw(STORAGE_KEYS.accounting, seed.ACCOUNTING_ENTRIES);
  writeRaw(STORAGE_KEYS.payouts, seed.PAYOUTS);
  writeRaw(STORAGE_KEYS.posSales, seed.POS_SALES);
  writeRaw(STORAGE_KEYS.promotions, seed.PROMOTIONS);
  writeRaw(STORAGE_KEYS.reviews, seed.REVIEWS);
  writeRaw(STORAGE_KEYS.notifications, seed.NOTIFICATIONS);
  writeRaw(STORAGE_KEYS.returns, seed.RETURNS);
  writeRaw(STORAGE_KEYS.disputes, seed.DISPUTES);
  writeRaw(STORAGE_KEYS.stockEntries, seed.STOCK_ENTRIES);

  window.localStorage.setItem(STORAGE_KEYS.seedVersion, SEED_VERSION);
}

function fieldOf<T>(item: T, key: keyof T): unknown {
  return (item as unknown as Record<PropertyKey, unknown>)[key as PropertyKey];
}

export function createCollection<T>(key: string, seedData: T[], idKey: keyof T = "id" as keyof T) {
  return {
    getAll(): T[] {
      ensureSeeded();
      return readRaw<T[]>(key, seedData);
    },
    getById(id: string): T | undefined {
      return this.getAll().find((item) => fieldOf(item, idKey) === id);
    },
    save(items: T[]) {
      writeRaw(key, items);
    },
    upsert(item: T) {
      const items = this.getAll();
      const idx = items.findIndex((i) => fieldOf(i, idKey) === fieldOf(item, idKey));
      if (idx >= 0) items[idx] = item;
      else items.unshift(item);
      this.save(items);
      return item;
    },
    update(id: string, patch: Partial<T>) {
      const items = this.getAll();
      const idx = items.findIndex((i) => fieldOf(i, idKey) === id);
      if (idx === -1) return undefined;
      items[idx] = { ...items[idx], ...patch };
      this.save(items);
      return items[idx];
    },
    remove(id: string) {
      const items = this.getAll().filter((i) => fieldOf(i, idKey) !== id);
      this.save(items);
    },
  };
}

export { readRaw, writeRaw, ensureSeeded };
