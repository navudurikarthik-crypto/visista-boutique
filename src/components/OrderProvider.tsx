"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Minus,
  Plus,
  MessageCircle,
  CheckCircle2,
  Phone,
} from "lucide-react";

export type OrderProduct = {
  name: string;
  price?: string;
  image?: string;
};

type OrderContextValue = {
  openOrder: (product: OrderProduct) => void;
};

const OrderContext = createContext<OrderContextValue | null>(null);

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) {
    throw new Error("useOrder must be used within an OrderProvider");
  }
  return ctx;
}

const OWNER_WHATSAPP = "919390862164";
const OWNER_PHONE_HREF = "tel:+919390862164";
const SIZES = ["Free Size", "XS", "S", "M", "L", "XL", "XXL", "Custom"];

type Step = "form" | "sending" | "success";

export default function OrderProvider({ children }: { children: ReactNode }) {
  const [product, setProduct] = useState<OrderProduct | null>(null);
  const [step, setStep] = useState<Step>("form");

  const [size, setSize] = useState(SIZES[0]);
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const firstFieldRef = useRef<HTMLInputElement>(null);
  const isOpen = product !== null;

  const openOrder = (p: OrderProduct) => {
    setProduct(p);
    setStep("form");
    setSize(SIZES[0]);
    setQuantity(1);
    setName("");
    setPhone("");
    setAddress("");
    setNotes("");
    setErrors({});
  };

  const close = () => setProduct(null);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && step === "form") {
      const t = setTimeout(() => firstFieldRef.current?.focus(), 100);
      return () => clearTimeout(t);
    }
  }, [isOpen, step]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Please enter your name.";
    if (!/^[0-9+\s-]{7,15}$/.test(phone.trim()))
      next.phone = "Please enter a valid phone number.";
    if (!address.trim() || address.trim().length < 8)
      next.address = "Please enter your full delivery address.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!product || !validate()) return;

    setStep("sending");

    const lines = [
      "New Order Request – Visista by Neelu",
      "",
      `Product: ${product.name}${product.price ? ` (${product.price})` : ""}`,
      `Size: ${size}`,
      `Quantity: ${quantity}`,
      `Customer Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Delivery Address: ${address.trim()}`,
      `Notes: ${notes.trim() || "-"}`,
    ];
    const message = encodeURIComponent(lines.join("\n"));
    const waUrl = `https://wa.me/${OWNER_WHATSAPP}?text=${message}`;

    // Small delay purely for a polished "sending" UI state before handoff to WhatsApp.
    setTimeout(() => {
      window.open(waUrl, "_blank", "noopener,noreferrer");
      setStep("success");
    }, 550);
  };

  return (
    <OrderContext.Provider value={{ openOrder }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/50 px-4 backdrop-blur-sm"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Order request form"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-[88vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-lifted sm:p-7"
            >
              <button
                type="button"
                aria-label="Close"
                onClick={close}
                className="absolute right-4 top-4 rounded-full p-1.5 text-ink/40 transition-colors hover:bg-lavender-50 hover:text-plum"
              >
                <X size={18} />
              </button>

              {step !== "success" && product && (
                <>
                  <p className="text-xs font-medium uppercase tracking-wide text-gold-dark">
                    Order Request
                  </p>
                  <h3 className="mt-1 pr-6 font-display text-xl text-ink">
                    {product.name}
                  </h3>
                  {product.price && (
                    <p className="mt-0.5 font-display text-base font-semibold text-plum">
                      {product.price}
                    </p>
                  )}
                  <p className="mt-3 text-xs leading-relaxed text-ink/50">
                    Share your details below — we&rsquo;ll confirm availability,
                    pricing and delivery with you personally over WhatsApp or
                    a call. No online payment is required right now.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <Field label="Size">
                        <select
                          value={size}
                          onChange={(e) => setSize(e.target.value)}
                          className="w-full rounded-xl border border-plum/15 bg-white px-3 py-2.5 text-sm text-ink focus:border-plum focus:outline-none focus:ring-2 focus:ring-plum/15"
                        >
                          {SIZES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </Field>

                      <Field label="Quantity">
                        <div className="flex items-center justify-between rounded-xl border border-plum/15 px-2 py-1.5">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() =>
                              setQuantity((q) => Math.max(1, q - 1))
                            }
                            className="flex h-7 w-7 items-center justify-center rounded-lg text-plum transition-colors hover:bg-lavender-50"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="text-sm font-medium text-ink">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() =>
                              setQuantity((q) => Math.min(20, q + 1))
                            }
                            className="flex h-7 w-7 items-center justify-center rounded-lg text-plum transition-colors hover:bg-lavender-50"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </Field>
                    </div>

                    <Field label="Your Name" error={errors.name}>
                      <input
                        ref={firstFieldRef}
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Ananya Reddy"
                        className={inputClass(!!errors.name)}
                      />
                    </Field>

                    <Field label="Phone Number" error={errors.phone}>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. +91 98765 43210"
                        className={inputClass(!!errors.phone)}
                      />
                    </Field>

                    <Field label="Delivery Address" error={errors.address}>
                      <textarea
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        rows={3}
                        placeholder="House/flat no., street, area, city, PIN code"
                        className={inputClass(!!errors.address) + " resize-none"}
                      />
                    </Field>

                    <Field label="Additional Notes (optional)">
                      <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        rows={2}
                        placeholder="Colour preference, blouse size, occasion date, etc."
                        className={inputClass(false) + " resize-none"}
                      />
                    </Field>

                    <button
                      type="submit"
                      disabled={step === "sending"}
                      className="btn-primary mt-2 w-full justify-center disabled:opacity-70"
                    >
                      <MessageCircle size={16} />
                      {step === "sending"
                        ? "Preparing your request…"
                        : "Send Order Request via WhatsApp"}
                    </button>

                    <p className="text-center text-xs text-ink/45">
                      Prefer to talk?{" "}
                      <a
                        href={OWNER_PHONE_HREF}
                        className="inline-flex items-center gap-1 font-medium text-plum hover:underline"
                      >
                        <Phone size={12} /> Call us instead
                      </a>
                    </p>
                  </form>
                </>
              )}

              {step === "success" && product && (
                <div className="flex flex-col items-center py-4 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-lavender-50">
                    <CheckCircle2 size={30} className="text-plum" />
                  </div>
                  <h3 className="mt-4 font-display text-xl text-ink">
                    Request Ready to Send
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink/60">
                    We&rsquo;ve opened WhatsApp with your order details for{" "}
                    <span className="font-medium text-ink/80">
                      {product.name}
                    </span>
                    . Hit send there and our team will confirm availability,
                    price and delivery with you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={close}
                    className="btn-secondary mt-6"
                  >
                    Done
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </OrderContext.Provider>
  );
}

function inputClass(hasError: boolean) {
  return `w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/30 focus:outline-none focus:ring-2 ${
    hasError
      ? "border-red-300 focus:border-red-400 focus:ring-red-100"
      : "border-plum/15 focus:border-plum focus:ring-plum/15"
  }`;
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-ink/55">
        {label}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-500">{error}</span>}
    </label>
  );
}
