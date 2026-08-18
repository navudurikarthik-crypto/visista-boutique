"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2 } from "lucide-react";
import type { SerializedProduct } from "@/lib/types";

const CATEGORY_OPTIONS = ["Sarees", "Lehengas", "Designer Gowns"];

type Props = {
  mode: "create" | "edit";
  product?: SerializedProduct;
};

export default function ProductForm({ mode, product }: Props) {
  const router = useRouter();
  const [name, setName] = useState(product?.name ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [price, setPrice] = useState(product?.price?.toString() ?? "");
  const [category, setCategory] = useState(product?.category ?? CATEGORY_OPTIONS[0]);
  const [images, setImages] = useState(product?.images?.join(", ") ?? "");
  const [sizes, setSizes] = useState(product?.sizes?.join(", ") ?? "Free Size");
  const [sku, setSku] = useState(product?.sku ?? "");
  const [stock, setStock] = useState(product?.stock?.toString() ?? "0");
  const [isNew, setIsNew] = useState(product?.isNew ?? true);
  const [isActive, setIsActive] = useState(product?.isActive ?? true);

  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const autoSlug = () => {
    if (mode === "edit") return; // Don't rewrite an existing product's slug from name edits.
    setSlug(
      name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const payload = {
      name: name.trim(),
      slug: slug.trim(),
      description: description.trim(),
      price: Number(price),
      category,
      images: images.split(",").map((s) => s.trim()).filter(Boolean),
      sizes: sizes.split(",").map((s) => s.trim()).filter(Boolean),
      sku: sku.trim(),
      stock: Number(stock),
      isNew,
      isActive,
    };

    if (!payload.name || !payload.slug || !payload.description || !payload.sku) {
      setError("Please fill in all required fields.");
      return;
    }
    if (!Number.isFinite(payload.price) || payload.price <= 0) {
      setError("Price must be a positive number.");
      return;
    }
    if (!Number.isFinite(payload.stock) || payload.stock < 0) {
      setError("Stock must be a non-negative number.");
      return;
    }
    if (payload.images.length === 0) {
      setError("Please provide at least one image path.");
      return;
    }

    setSaving(true);
    try {
      const url =
        mode === "create" ? "/api/admin/products" : `/api/admin/products/${product?.id}`;
      const method = mode === "create" ? "POST" : "PATCH";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        setSaving(false);
        return;
      }

      router.push("/admin/products");
      router.refresh();
    } catch {
      setError("Network error — please try again.");
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!product) return;
    if (!confirm(`Delete "${product.name}"? This cannot be undone.`)) return;

    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/products/${product.id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not delete product.");
        setDeleting(false);
        return;
      }
      router.push("/admin/products");
      router.refresh();
    } catch {
      setError("Network error — please try again.");
      setDeleting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Product Name">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={autoSlug}
            required
            className={inputClass}
          />
        </Field>
        <Field label="Slug (URL)">
          <input
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            required
            pattern="[a-z0-9-]+"
            title="Lowercase letters, numbers and hyphens only"
            className={inputClass}
          />
        </Field>
      </div>

      <Field label="Description">
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          rows={4}
          className={inputClass + " resize-none"}
        />
      </Field>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <Field label="Price (₹)">
          <input
            type="number"
            min="0"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            className={inputClass}
          />
        </Field>
        <Field label="Stock Quantity">
          <input
            type="number"
            min="0"
            step="1"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            required
            className={inputClass}
          />
        </Field>
        <Field label="SKU">
          <input value={sku} onChange={(e) => setSku(e.target.value)} required className={inputClass} />
        </Field>
      </div>

      <Field label="Category">
        <select value={category} onChange={(e) => setCategory(e.target.value)} className={inputClass}>
          {CATEGORY_OPTIONS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Photos — paste image links, separated by commas (first is the main photo)">
        <input
          value={images}
          onChange={(e) => setImages(e.target.value)}
          placeholder="https://i.ibb.co/xxxxx/photo.jpg"
          required
          className={inputClass}
        />
        <p className="mt-1.5 text-xs text-ink/45">
          New photo? Go to imgbb.com, drag your photo in (no account needed), then copy the
          &ldquo;Direct link&rdquo; it gives you and paste it here.
        </p>
      </Field>

      <Field label="Sizes (comma-separated)">
        <input
          value={sizes}
          onChange={(e) => setSizes(e.target.value)}
          placeholder="S, M, L, XL"
          required
          className={inputClass}
        />
      </Field>

      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm text-ink/70">
          <input
            type="checkbox"
            checked={isNew}
            onChange={(e) => setIsNew(e.target.checked)}
            className="h-4 w-4 rounded border-plum/30 text-plum focus:ring-plum/20"
          />
          Mark as &ldquo;New&rdquo;
        </label>
        <label className="flex items-center gap-2 text-sm text-ink/70">
          <input
            type="checkbox"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            className="h-4 w-4 rounded border-plum/30 text-plum focus:ring-plum/20"
          />
          Active (visible on storefront)
        </label>
      </div>

      {error && (
        <p className="rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-600">{error}</p>
      )}

      <div className="flex items-center gap-3 pt-2">
        <button type="submit" disabled={saving} className="btn-primary disabled:opacity-70">
          {saving ? (
            <>
              <Loader2 size={16} className="animate-spin" /> Saving…
            </>
          ) : mode === "create" ? (
            "Create Product"
          ) : (
            "Save Changes"
          )}
        </button>

        {mode === "edit" && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="inline-flex items-center gap-1.5 rounded-full border border-red-200 px-5 py-3 text-sm font-medium text-red-500 transition-colors hover:bg-red-50 disabled:opacity-60"
          >
            {deleting ? <Loader2 size={15} className="animate-spin" /> : <Trash2 size={15} />}
            Delete
          </button>
        )}
      </div>
    </form>
  );
}

const inputClass =
  "w-full rounded-xl border border-plum/15 bg-white px-3.5 py-2.5 text-sm text-ink focus:border-plum focus:outline-none focus:ring-2 focus:ring-plum/15";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-ink/55">{label}</span>
      {children}
    </label>
  );
}
