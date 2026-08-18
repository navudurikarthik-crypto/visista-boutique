"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

type Review = {
  name: string;
  quote: string;
  avatarColor: string;
};

const REVIEWS: Review[] = [
  {
    name: "Priya S.",
    quote: "The quality, the fit, the style — everything is just perfect!",
    avatarColor: "#C7A6E0",
  },
  {
    name: "Ananya R.",
    quote: "Neelu ma'am's personal attention makes every piece so special.",
    avatarColor: "#E0C158",
  },
  {
    name: "Kavya M.",
    quote: "My go-to boutique for every occasion. Absolutely love it!",
    avatarColor: "#4A1D63",
  },
];

export default function Testimonials() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const onScroll = () => {
      const cardWidth = el.firstElementChild
        ? (el.firstElementChild as HTMLElement).offsetWidth + 16
        : el.clientWidth;
      setActive(Math.round(el.scrollLeft / cardWidth));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (i: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.children[i] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({ left: card.offsetLeft - 0, behavior: "smooth" });
    }
    setActive(i);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <h2 className="font-display text-3xl text-ink sm:text-[2.2rem]">
        What Our Customers Say
      </h2>
      <div className="flourish mt-4 justify-start">
        <span className="text-sm">✦</span>
      </div>

      <div
        ref={scrollerRef}
        className="mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 sm:grid sm:grid-cols-1 sm:gap-4 sm:overflow-visible md:grid-cols-1"
      >
        {REVIEWS.map((r) => (
          <div
            key={r.name}
            className="w-[86%] shrink-0 snap-start rounded-2xl bg-white p-5 shadow-soft transition-shadow duration-300 hover:shadow-card sm:w-full"
          >
            <div className="flex items-center justify-between">
              <div className="flex gap-0.5 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <Quote size={22} className="text-lavender-200" />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              {r.quote}
            </p>
            <div className="mt-4 flex items-center gap-2.5">
              <span
                className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold text-white"
                style={{ backgroundColor: r.avatarColor }}
              >
                {r.name.charAt(0)}
              </span>
              <span className="text-sm font-medium text-ink/80">
                — {r.name}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Dots (mobile carousel indicator) */}
      <div className="mt-5 flex items-center justify-center gap-2 sm:hidden">
        {REVIEWS.map((r, i) => (
          <button
            key={r.name}
            type="button"
            aria-label={`Show review from ${r.name}`}
            onClick={() => goTo(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              active === i ? "w-6 bg-plum" : "w-2 bg-plum/25"
            }`}
          />
        ))}
      </div>
    </motion.div>
  );
}
