"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Minus, Plus, ShoppingBag, MessageCircle, Check } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { useOrder } from "@/components/OrderProvider";
import { formatINR } from "@/lib/format";
import type { SerializedProduct } from "@/lib/types";

export default function AddToCartForm({ product }: { product: SerializedProduct }) {
  const [size, setSize] = useState(product.sizes[0] ?? "Free Size");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();
  const { openOrder } = useOrder();
  const router = useRouter();

  const outOfStock = product.stock <= 0;
  const maxQty = Math.min(product.stock, 20);

  const handleAddToCart = () => {
    if (outOfStock) return;
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: product.images[0] ?? "/images/hero-visual.jpg",
        size,
        stock: product.stock,
      },
      quantity
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleBuyNow = () => {
    if (outOfStock) return;
    handleAddToCart();
    router.push("/checkout");
  };

  return (
    <div className="space-y-5">
      {outOfStock ? (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
          This item is currently out of stock.
        </p>
      ) : product.stock <= 5 ? (
        <p className="text-sm font-medium text-gold-dark">
          Only {product.stock} left in stock
        </p>
      ) : null}

      {product.sizes.length > 0 && (
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-ink/50">
            Size
          </p>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                  size === s
                    ? "border-plum bg-plum text-white"
                    : "border-plum/15 bg-white text-ink/70 hover:border-plum/40"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-ink/50">
          Quantity
        </p>
        <div className="flex w-fit items-center justify-between rounded-xl border border-plum/15 px-2 py-1.5">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-plum transition-colors hover:bg-lavender-50"
          >
            <Minus size={15} />
          </button>
          <span className="w-10 text-center text-sm font-medium text-ink">
            {quantity}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
            disabled={quantity >= maxQty}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-plum transition-colors hover:bg-lavender-50 disabled:opacity-30"
          >
            <Plus size={15} />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
        <button
          type="button"
          onClick={handleBuyNow}
          disabled={outOfStock}
          className="btn-primary flex-1 justify-center disabled:pointer-events-none disabled:opacity-40"
        >
          Buy Now
        </button>
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={outOfStock}
          className="btn-secondary flex-1 justify-center disabled:pointer-events-none disabled:opacity-40"
        >
          {added ? (
            <>
              <Check size={16} className="text-green-600" /> Added
            </>
          ) : (
            <>
              <ShoppingBag size={16} /> Add to Cart
            </>
          )}
        </button>
      </div>

      <button
        type="button"
        onClick={() =>
          openOrder({
            name: product.name,
            price: formatINR(product.price),
            image: product.images[0],
          })
        }
        disabled={outOfStock}
        className="flex w-full items-center justify-center gap-2 text-sm font-medium text-plum transition-colors hover:text-plum-light disabled:pointer-events-none disabled:opacity-40"
      >
        <MessageCircle size={15} />
        Or order this item directly via WhatsApp
      </button>
    </div>
  );
}
