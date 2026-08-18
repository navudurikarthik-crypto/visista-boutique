const STYLES: Record<string, string> = {
  NEW: "bg-blue-50 text-blue-600",
  CONFIRMED: "bg-lavender-100 text-plum",
  PROCESSING: "bg-gold-light/40 text-gold-dark",
  SHIPPED: "bg-indigo-50 text-indigo-600",
  DELIVERED: "bg-green-50 text-green-600",
  CANCELLED: "bg-red-50 text-red-600",
  PENDING: "bg-yellow-50 text-yellow-700",
  PAID: "bg-green-50 text-green-600",
  FAILED: "bg-red-50 text-red-600",
  REFUNDED: "bg-gray-100 text-gray-600",
};

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold ${
        STYLES[status] ?? "bg-gray-100 text-gray-600"
      }`}
    >
      {status}
    </span>
  );
}
