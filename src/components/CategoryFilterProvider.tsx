"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export const CATEGORIES = ["All", "Sarees", "Lehengas", "Designer Gowns"] as const;
export type Category = (typeof CATEGORIES)[number];

type CategoryContextValue = {
  category: Category;
  setCategory: (c: Category) => void;
};

const CategoryContext = createContext<CategoryContextValue | null>(null);

export function useCategoryFilter() {
  const ctx = useContext(CategoryContext);
  if (!ctx) {
    throw new Error("useCategoryFilter must be used within a CategoryFilterProvider");
  }
  return ctx;
}

export default function CategoryFilterProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [category, setCategory] = useState<Category>("All");
  return (
    <CategoryContext.Provider value={{ category, setCategory }}>
      {children}
    </CategoryContext.Provider>
  );
}
