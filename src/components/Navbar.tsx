"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X, MessageCircle, ShoppingBag } from "lucide-react";
import { useCategoryFilter, type Category } from "@/components/CategoryFilterProvider";
import { useCart } from "@/components/CartProvider";
import { useCartDrawer } from "@/components/CartDrawerProvider";
import { whatsAppLink } from "@/lib/site-config";

type NavLink = {
  label: string;
  href: string;
  children?: { label: string; href: string; category?: Category }[];
};

const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  {
    label: "Collections",
    href: "#collections",
    children: [
      { label: "Sarees", href: "#new-arrivals", category: "Sarees" },
      { label: "Lehengas", href: "#new-arrivals", category: "Lehengas" },
      { label: "Designer Gowns", href: "#new-arrivals", category: "Designer Gowns" },
      { label: "Custom Stitching", href: "#contact" },
    ],
  },
  { label: "New Arrivals", href: "#new-arrivals" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);
  const { setCategory } = useCategoryFilter();
  const { itemCount } = useCart();
  const { open: openCart } = useCartDrawer();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-soft"
          : "bg-white/70 backdrop-blur-sm"
      }`}
    >
      <div className="container-max section-padding">
        <nav className="flex items-center justify-between py-3 sm:py-4">
          {/* Logo */}
          <a href="#home" className="flex flex-col leading-none shrink-0">
            <span className="font-display text-2xl sm:text-[28px] text-plum tracking-wide">
              Visista
            </span>
            <span className="text-[10px] sm:text-[11px] tracking-[0.35em] text-gold-dark font-body pl-0.5">
              BY NEELU
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-9 font-body text-[15px] text-ink/80">
            {NAV_LINKS.map((link) => (
              <li
                key={link.label}
                className="relative"
                onMouseEnter={() => link.children && setOpenDropdown(true)}
                onMouseLeave={() => link.children && setOpenDropdown(false)}
              >
                <a
                  href={link.href}
                  className="flex items-center gap-1 py-2 transition-colors duration-200 hover:text-plum"
                >
                  {link.label}
                  {link.children && (
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${
                        openDropdown ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </a>

                {link.children && (
                  <AnimatePresence>
                    {openDropdown && (
                      <motion.ul
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-0 top-full mt-1 w-48 overflow-hidden rounded-xl bg-white py-2 shadow-lifted ring-1 ring-plum/5"
                      >
                        {link.children.map((child) => (
                          <li key={child.label}>
                            <a
                              href={child.href}
                              onClick={() => {
                                if (child.category) setCategory(child.category);
                                setOpenDropdown(false);
                              }}
                              className="block px-4 py-2.5 text-sm text-ink/75 transition-colors hover:bg-lavender-50 hover:text-plum"
                            >
                              {child.label}
                            </a>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 sm:gap-2">
            {/* WhatsApp CTA (desktop) */}
            <a
              href={whatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-2 rounded-full bg-plum px-5 py-2.5 text-sm font-medium text-white shadow-soft transition-all duration-300 hover:bg-plum-light hover:-translate-y-0.5 hover:shadow-lifted"
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>

            {/* Cart (all breakpoints) */}
            <button
              type="button"
              aria-label={`Open cart${itemCount > 0 ? `, ${itemCount} items` : ""}`}
              onClick={openCart}
              className="relative p-2 text-plum transition-transform hover:scale-105"
            >
              <ShoppingBag size={22} strokeWidth={1.7} />
              {itemCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold px-1 text-[10px] font-semibold text-plum-dark">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile toggle */}
            <button
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden text-plum p-2 -mr-2"
            >
              {mobileOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden bg-white shadow-soft"
          >
            <ul className="flex flex-col divide-y divide-plum/5 px-6 py-2">
              {NAV_LINKS.map((link) => (
                <li key={link.label} className="py-3">
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-body text-base text-ink/85 hover:text-plum"
                  >
                    {link.label}
                  </a>
                  {link.children && (
                    <ul className="mt-2 flex flex-col gap-2 pl-3">
                      {link.children.map((child) => (
                        <li key={child.label}>
                          <a
                            href={child.href}
                            onClick={() => {
                              if (child.category) setCategory(child.category);
                              setMobileOpen(false);
                            }}
                            className="text-sm text-ink/60 hover:text-plum"
                          >
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              <li className="py-4">
                <a
                  href={whatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-plum px-5 py-2.5 text-sm font-medium text-white shadow-soft"
                >
                  <MessageCircle size={16} />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
