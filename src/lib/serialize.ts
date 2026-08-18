import type { SerializedProduct } from "@/lib/types";

export function serializeProduct(p: {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: unknown;
  category: string;
  images: string[];
  sizes: string[];
  sku: string;
  stock: number;
  isNew: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}): SerializedProduct {
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    description: p.description,
    price: Number(p.price),
    category: p.category,
    images: p.images,
    sizes: p.sizes,
    sku: p.sku,
    stock: p.stock,
    isNew: p.isNew,
    isActive: p.isActive,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  };
}
