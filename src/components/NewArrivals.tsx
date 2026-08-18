"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight, ShoppingBag } from "lucide-react";
import { useOrder } from "@/components/OrderProvider";
import { useCategoryFilter, CATEGORIES } from "@/components/CategoryFilterProvider";
import { formatINR } from "@/lib/format";
import type { SerializedProduct } from "@/lib/types";

export default function NewArrivals({ products }: { products: SerializedProduct[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const { openOrder } = useOrder();
  const { category, setCategory } = useCategoryFilter();

  const filtered =
    category === "All" ? products : products.filter((p) => p.category === category);

  const updateArrows = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  };

  useEffect(() => {
    updateArrows();
    const el = scrollerRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    return () => {
      el.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, []);

  // Reset scroll position and re-measure arrows whenever the filter changes
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollTo({ left: 0 });
    const t = setTimeout(updateArrows, 50);
    return () => clearTimeout(t);
  }, [category]);

  const scrollByCards = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const distance = card ? card.offsetWidth + 20 : 260;
    el.scrollBy({ left: dir * distance * 2, behavior: "smooth" });
  };

  return (
    <section id="new-arrivals" className="scroll-mt-20 bg-ivory-light py-16 sm:py-20 lg:py-24">
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <h2 className="font-display text-3xl text-ink sm:text-4xl">
              New Arrivals
            </h2>
            <div className="flourish mt-4 justify-start">
              <span className="text-sm">✦</span>
            </div>
          </div>
          <Link
            href="#collections"
            onClick={() => setCategory("All")}
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-plum transition-colors hover:text-plum-light"
          >
            View All
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        {/* Category filter pills */}
        <div className="mt-7 flex flex-wrap gap-2.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-300 sm:text-sm ${
                category === cat
                  ? "bg-plum text-white shadow-soft"
                  : "bg-white text-ink/60 ring-1 ring-plum/10 hover:bg-lavender-50 hover:text-plum"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative mt-8">
          {/* Prev / Next controls */}
          <button
            type="button"
            aria-label="Scroll previous"
            onClick={() => scrollByCards(-1)}
            disabled={!canScrollLeft}
            className="absolute -left-2 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full bg-white p-2.5 shadow-lifted transition-all duration-200 hover:bg-lavender-50 disabled:pointer-events-none disabled:opacity-0 sm:flex sm:-left-4"
          >
            <ChevronLeft size={20} className="text-plum" />
          </button>
          <button
            type="button"
            aria-label="Scroll next"
            onClick={() => scrollByCards(1)}
            disabled={!canScrollRight}
            className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full bg-white p-2.5 shadow-lifted transition-all duration-200 hover:bg-lavender-50 disabled:pointer-events-none disabled:opacity-0 sm:flex sm:-right-4"
          >
            <ChevronRight size={20} className="text-plum" />
          </button>

          <div
            ref={scrollerRef}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {filtered.map((p, i) => {
                const outOfStock = p.stock <= 0;
                return (
                  <motion.div
                    key={p.id}
                    data-card
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.4, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    className="group w-[46%] shrink-0 snap-start sm:w-[31%] lg:w-[calc(100%/6-14px)]"
                  >
                    <Link href={`/products/${p.slug}`} className="block">
                      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-soft transition-shadow duration-300 group-hover:shadow-lifted">
                        <Image
                          src={p.images[0] ?? "/images/hero-visual.jpg"}
                          alt={p.name}
                          fill
                          sizes="(min-width: 1024px) 16vw, 40vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                        />
                        {p.isNew && (
                          <span className="absolute left-2.5 top-2.5 rounded-full bg-plum px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white shadow-sm">
                            New
                          </span>
                        )}
                        {outOfStock && (
                          <div className="absolute inset-0 flex items-center justify-center bg-ink/50">
                            <span className="rounded-full bg-white px-3 py-1 text-[11px] font-medium text-ink">
                              Out of Stock
                            </span>
                          </div>
                        )}
                      </div>
                    </Link>
                    <div className="mt-3">
                      <Link href={`/products/${p.slug}`}>
                        <h3 className="line-clamp-2 text-[13px] font-medium leading-snug text-ink/85 transition-colors hover:text-plum sm:text-sm">
                          {p.name}
                        </h3>
                      </Link>
                      <p className="mt-1 font-display text-sm font-semibold text-plum sm:text-base">
                        {formatINR(p.price)}
                      </p>
                      <button
                        type="button"
                        disabled={outOfStock}
                        onClick={() =>
                          openOrder({
                            name: p.name,
                            price: formatINR(p.price),
                            image: p.images[0],
                          })
                        }
                        className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-plum px-3 py-2 text-xs font-medium text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-plum-light hover:shadow-card disabled:pointer-events-none disabled:opacity-40 disabled:hover:translate-y-0 sm:text-[13px]"
                      >
                        <ShoppingBag size={13} />
                        {outOfStock ? "Unavailable" : "Order Now"}
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {filtered.length === 0 && (
            <p className="py-10 text-center text-sm text-ink/50">
              No products in this category yet — check back soon, or{" "}
              <Link href="#contact" className="font-medium text-plum hover:underline">
                get in touch
              </Link>{" "}
              for a custom order.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
