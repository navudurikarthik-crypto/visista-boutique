"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

const ORDER_STATUSES = [
  "NEW",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
] as const;
const PAYMENT_STATUSES = ["PENDING", "PAID", "FAILED", "REFUNDED"] as const;

export default function OrderStatusForm({
  orderId,
  orderStatus,
  paymentStatus,
}: {
  orderId: string;
  orderStatus: string;
  paymentStatus: string;
}) {
  const router = useRouter();
  const [status, setStatus] = useState(orderStatus);
  const [payment, setPayment] = useState(paymentStatus);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const dirty = status !== orderStatus || payment !== paymentStatus;

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderStatus: status, paymentStatus: payment }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not update order.");
        setSaving(false);
        return;
      }
      setSaved(true);
      setSaving(false);
      router.refresh();
      setTimeout(() => setSaved(false), 2000);
    } catch {
      setError("Network error — please try again.");
      setSaving(false);
    }
  };

  return (
    <div className="rounded-2xl bg-white p-5 shadow-soft sm:p-6">
      <h2 className="font-display text-lg text-ink">Update Status</h2>

      <div className="mt-4 space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-ink/55">Order Status</span>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full rounded-xl border border-plum/15 bg-white px-3.5 py-2.5 text-sm focus:border-plum focus:outline-none focus:ring-2 focus:ring-plum/15"
          >
            {ORDER_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-ink/55">Payment Status</span>
          <select
            value={payment}
            onChange={(e) => setPayment(e.target.value)}
            className="w-full rounded-xl border border-plum/15 bg-white px-3.5 py-2.5 text-sm focus:border-plum focus:outline-none focus:ring-2 focus:ring-plum/15"
          >
            {PAYMENT_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>

      {error && (
        <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-xs text-red-600">{error}</p>
      )}

      <button
        type="button"
        onClick={handleSave}
        disabled={!dirty || saving}
        className="btn-primary mt-4 w-full justify-center disabled:opacity-50"
      >
        {saving ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Saving…
          </>
        ) : saved ? (
          "Saved"
        ) : (
          "Save Changes"
        )}
      </button>
    </div>
  );
}
