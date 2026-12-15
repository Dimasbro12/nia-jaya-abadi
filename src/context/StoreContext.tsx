"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  Category,
  INITIAL_CATEGORIES,
  INITIAL_PRODUCTS,
  INITIAL_RFQS,
  Product,
  RfqMessage,
} from "@/data/products";

interface StoreContextType {
  products: Product[];
  categories: Category[];
  rfqs: RfqMessage[];
  rfqDraftItems: string[];
  addProduct: (product: Omit<Product, "id">) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addCategory: (category: Omit<Category, "id">) => void;
  updateCategory: (id: string, category: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  addRfq: (rfq: Omit<RfqMessage, "id" | "createdAt" | "status">) => RfqMessage;
  updateRfqStatus: (id: string, status: RfqMessage["status"]) => void;
  deleteRfq: (id: string) => void;
  addRfqDraftItem: (itemName: string) => void;
  clearRfqDraftItems: () => void;
  resetDemoData: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const STORAGE_KEYS = {
  products: "nja_products_v1",
  categories: "nja_categories_v1",
  rfqs: "nja_rfqs_v2",
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [rfqs, setRfqs] = useState<RfqMessage[]>(INITIAL_RFQS);
  const [rfqDraftItems, setRfqDraftItems] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedProducts = localStorage.getItem(STORAGE_KEYS.products);
      const savedCategories = localStorage.getItem(STORAGE_KEYS.categories);
      const savedRfqs = localStorage.getItem(STORAGE_KEYS.rfqs);

      if (savedProducts) setProducts(JSON.parse(savedProducts));
      if (savedCategories) setCategories(JSON.parse(savedCategories));
      if (savedRfqs) setRfqs(JSON.parse(savedRfqs));
    } catch {
      // Fallback to initial seed data if localStorage is unavailable
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
    } catch {
      // ignore quota errors
    }
  }, [products, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.categories, JSON.stringify(categories));
    } catch {
      // ignore quota errors
    }
  }, [categories, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.rfqs, JSON.stringify(rfqs));
    } catch {
      // ignore quota errors
    }
  }, [rfqs, hydrated]);

  const addProduct = (product: Omit<Product, "id">) => {
    const newItem: Product = {
      ...product,
      id: `prd-${Date.now()}`,
    };
    setProducts((prev) => [newItem, ...prev]);
  };

  const updateProduct = (id: string, updated: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };

  const addCategory = (category: Omit<Category, "id">) => {
    const newCat: Category = {
      ...category,
      id: `cat-${Date.now()}`,
    };
    setCategories((prev) => [...prev, newCat]);
  };

  const updateCategory = (id: string, updated: Partial<Category>) => {
    setCategories((prev) =>
      prev.map((cat) => (cat.id === id ? { ...cat, ...updated } : cat))
    );
  };

  const deleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((cat) => cat.id !== id));
  };

  const addRfq = (rfq: Omit<RfqMessage, "id" | "createdAt" | "status">) => {
    const now = new Date();
    const formatted = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
      now.getDate()
    ).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(
      now.getMinutes()
    ).padStart(2, "0")}`;

    const newRfq: RfqMessage = {
      ...rfq,
      id: `RFQ-${now.getFullYear()}-${String(Math.floor(100 + Math.random() * 900))}`,
      createdAt: formatted,
      status: "Baru",
    };
    setRfqs((prev) => [newRfq, ...prev]);
    return newRfq;
  };

  const updateRfqStatus = (id: string, status: RfqMessage["status"]) => {
    setRfqs((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
  };

  const deleteRfq = (id: string) => {
    setRfqs((prev) => prev.filter((r) => r.id !== id));
  };

  const addRfqDraftItem = (itemName: string) => {
    setRfqDraftItems((prev) => (prev.includes(itemName) ? prev : [...prev, itemName]));
  };

  const clearRfqDraftItems = () => setRfqDraftItems([]);

  const resetDemoData = () => {
    setProducts(INITIAL_PRODUCTS);
    setCategories(INITIAL_CATEGORIES);
    setRfqs(INITIAL_RFQS);
    try {
      localStorage.removeItem(STORAGE_KEYS.products);
      localStorage.removeItem(STORAGE_KEYS.categories);
      localStorage.removeItem(STORAGE_KEYS.rfqs);
    } catch {
      // ignore
    }
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        rfqs,
        rfqDraftItems,
        addProduct,
        updateProduct,
        deleteProduct,
        addCategory,
        updateCategory,
        deleteCategory,
        addRfq,
        updateRfqStatus,
        deleteRfq,
        addRfqDraftItem,
        clearRfqDraftItems,
        resetDemoData,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
