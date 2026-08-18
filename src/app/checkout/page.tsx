"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { formatINR } from "@/lib/format";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const router = useRouter();

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const shippingAmount = 0;
  const total = subtotal + shippingAmount;

  const validate = () => {
    const next: Record<string, string> = {};
    if (!customerName.trim()) next.customerName = "Please enter your name.";
    if (!/^[0-9+\s-]{7,15}$/.test(customerPhone.trim()))
      next.customerPhone = "Please enter a valid phone number.";
    if (!customerAddress.trim() || customerAddress.trim().length < 10)
      next.customerAddress = "Please enter your full delivery address.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    if (items.length === 0) return;
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerPhone,
          customerAddress,
          notes,
          items: items.map((i) => ({
            productId: i.productId,
            size: i.size,
            quantity: i.quantity,
          })),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setServerError(data.error || "Something went wrong. Please try again.");
        setSubmitting(false);
        return;
      }

      clearCart();
      router.push(`/order-confirmation/${data.order.orderNumber}`);
    } catch {
      setServerError("Network error — please check your connection and try again.");
      setSubmitting(false);
    }
  };

  return (
    <main>
      <Navbar />

      <section className="bg-ivory py-10 sm:py-14">
        <div className="container-max section-padding">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-1.5 text-sm text-ink/50 hover:text-plum"
          >
            <ArrowLeft size={15} /> Continue Shopping
          </Link>

          <h1 className="font-display text-3xl text-ink sm:text-4xl">Checkout</h1>

          {items.length === 0 ? (
            <div className="mt-10 rounded-2xl bg-white p-8 text-center shadow-soft">
              <p className="text-ink/60">Your cart is empty.</p>
              <Link href="/#new-arrivals" className="btn-primary mt-5 inline-flex">
                Browse New Arrivals
              </Link>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
              <motion.form
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                onSubmit={handleSubmit}
                className="space-y-5 rounded-2xl bg-white p-6 shadow-soft sm:p-7"
              >
                <h2 className="font-display text-lg text-ink">Delivery Details</h2>

                <Field label="Full Name" error={errors.customerName}>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Ananya Reddy"
                    className={inputClass(!!errors.customerName)}
                  />
                </Field>

                <Field label="Phone Number" error={errors.customerPhone}>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="e.g. +91 98765 43210"
                    className={inputClass(!!errors.customerPhone)}
                  />
                </Field>

                <Field label="Delivery Address" error={errors.customerAddress}>
                  <textarea
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    rows={3}
                    placeholder="House/flat no., street, area, city, PIN code"
                    className={inputClass(!!errors.customerAddress) + " resize-none"}
                  />
                </Field>

                <Field label="Order Notes (optional)">
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={2}
                    placeholder="Colour preference, occasion date, etc."
                    className={inputClass(false) + " resize-none"}
                  />
                </Field>

                <p className="rounded-xl bg-lavender-50 px-4 py-3 text-xs leading-relaxed text-ink/60">
                  Payment and delivery are arranged manually — our team will
                  contact you after placing this order to confirm availability,
                  pricing and payment. No online payment is collected right now.
                </p>

                {serverError && (
                  <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
                    {serverError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full justify-center disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Placing Order…
                    </>
                  ) : (
                    `Place Order — ${formatINR(total)}`
                  )}
                </button>
              </motion.form>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="h-fit rounded-2xl bg-white p-6 shadow-soft sm:p-7"
              >
                <h2 className="font-display text-lg text-ink">Order Summary</h2>
                <ul className="mt-4 space-y-4">
                  {items.map((item) => (
                    <li key={`${item.productId}-${item.size}`} className="flex gap-3">
                      <div className="relative h-16 w-[52px] shrink-0 overflow-hidden rounded-lg">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="60px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 text-sm font-medium text-ink/85">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-xs text-ink/45">
                          Size: {item.size} · Qty: {item.quantity}
                        </p>
                      </div>
                      <p className="shrink-0 text-sm font-semibold text-plum">
                        {formatINR(item.price * item.quantity)}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 space-y-2 border-t border-plum/10 pt-4 text-sm">
                  <div className="flex justify-between text-ink/60">
                    <span>Subtotal</span>
                    <span>{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-ink/60">
                    <span>Shipping</span>
                    <span>{shippingAmount === 0 ? "Arranged manually" : formatINR(shippingAmount)}</span>
                  </div>
                  <div className="flex justify-between pt-2 text-base font-semibold text-ink">
                    <span>Total</span>
                    <span className="text-plum">{formatINR(total)}</span>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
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
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-ink/55">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-500">{error}</span>}
    </label>
  );
}
