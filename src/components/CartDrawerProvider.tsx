"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { formatINR } from "@/lib/format";

type DrawerContextValue = { open: () => void };
const DrawerContext = createContext<DrawerContextValue | null>(null);

export function useCartDrawer() {
  const ctx = useContext(DrawerContext);
  if (!ctx) throw new Error("useCartDrawer must be used within CartDrawerProvider");
  return ctx;
}

export default function CartDrawerProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const { items, removeItem, setQuantity, subtotal } = useCart();

  return (
    <DrawerContext.Provider value={{ open: () => setIsOpen(true) }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-[70] bg-ink/50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-label="Shopping cart"
              className="fixed right-0 top-0 z-[71] flex h-full w-full max-w-md flex-col bg-white shadow-lifted"
            >
              <div className="flex items-center justify-between border-b border-plum/10 px-5 py-4 sm:px-6">
                <h2 className="font-display text-lg text-ink">
                  Your Cart {items.length > 0 && `(${items.length})`}
                </h2>
                <button
                  type="button"
                  aria-label="Close cart"
                  onClick={() => setIsOpen(false)}
                  className="rounded-full p-1.5 text-ink/40 transition-colors hover:bg-lavender-50 hover:text-plum"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-6">
                {items.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <ShoppingBag size={36} className="text-plum/25" />
                    <p className="mt-4 text-sm text-ink/50">Your cart is empty.</p>
                    <Link
                      href="/#new-arrivals"
                      onClick={() => setIsOpen(false)}
                      className="btn-secondary mt-5"
                    >
                      Browse New Arrivals
                    </Link>
                  </div>
                ) : (
                  <ul className="space-y-5">
                    {items.map((item) => (
                      <li key={`${item.productId}-${item.size}`} className="flex gap-3">
                        <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <Link
                            href={`/products/${item.slug}`}
                            onClick={() => setIsOpen(false)}
                            className="line-clamp-2 text-sm font-medium text-ink/85 hover:text-plum"
                          >
                            {item.name}
                          </Link>
                          <p className="mt-0.5 text-xs text-ink/45">Size: {item.size}</p>
                          <p className="mt-1 text-sm font-semibold text-plum">
                            {formatINR(item.price)}
                          </p>

                          <div className="mt-2 flex items-center gap-3">
                            <div className="flex items-center rounded-lg border border-plum/15">
                              <button
                                type="button"
                                aria-label="Decrease quantity"
                                onClick={() =>
                                  setQuantity(item.productId, item.size, item.quantity - 1)
                                }
                                className="flex h-7 w-7 items-center justify-center text-plum hover:bg-lavender-50"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="w-7 text-center text-xs font-medium">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                aria-label="Increase quantity"
                                disabled={item.quantity >= item.stock}
                                onClick={() =>
                                  setQuantity(item.productId, item.size, item.quantity + 1)
                                }
                                className="flex h-7 w-7 items-center justify-center text-plum hover:bg-lavender-50 disabled:opacity-30"
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                            <button
                              type="button"
                              aria-label={`Remove ${item.name} from cart`}
                              onClick={() => removeItem(item.productId, item.size)}
                              className="text-ink/35 hover:text-red-500"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                          {item.quantity >= item.stock && (
                            <p className="mt-1 text-[11px] text-gold-dark">
                              Max available stock reached
                            </p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {items.length > 0 && (
                <div className="border-t border-plum/10 px-5 py-5 sm:px-6">
                  <div className="mb-4 flex items-center justify-between text-sm">
                    <span className="text-ink/60">Subtotal</span>
                    <span className="font-display text-lg font-semibold text-plum">
                      {formatINR(subtotal)}
                    </span>
                  </div>
                  <p className="mb-4 text-xs text-ink/45">
                    Shipping calculated at checkout. Payment collected manually — no
                    online payment yet.
                  </p>
                  <Link
                    href="/checkout"
                    onClick={() => setIsOpen(false)}
                    className="btn-primary w-full justify-center"
                  >
                    Proceed to Checkout
                  </Link>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </DrawerContext.Provider>
  );
}
