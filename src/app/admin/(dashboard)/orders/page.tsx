import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatINR } from "@/lib/format";
import StatusBadge from "@/components/admin/StatusBadge";

export const dynamic = "force-dynamic";

const STATUS_TABS = [
  "ALL",
  "NEW",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
] as const;

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: { status?: string };
}) {
  const status = searchParams.status?.toUpperCase();
  const activeStatus = STATUS_TABS.includes(status as (typeof STATUS_TABS)[number])
    ? (status as (typeof STATUS_TABS)[number])
    : "ALL";

  const orders = await prisma.order.findMany({
    where: activeStatus !== "ALL" ? { orderStatus: activeStatus } : {},
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="font-display text-2xl text-ink">Orders</h1>
      <p className="mt-1 text-sm text-ink/50">{orders.length} order(s)</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {STATUS_TABS.map((tab) => (
          <Link
            key={tab}
            href={tab === "ALL" ? "/admin/orders" : `/admin/orders?status=${tab}`}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              activeStatus === tab
                ? "bg-plum text-white"
                : "bg-white text-ink/60 ring-1 ring-plum/10 hover:bg-lavender-50"
            }`}
          >
            {tab}
          </Link>
        ))}
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-soft">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-plum/10 text-xs uppercase tracking-wide text-ink/40">
              <th className="p-4 font-medium">Order</th>
              <th className="p-4 font-medium">Customer</th>
              <th className="p-4 font-medium">Items</th>
              <th className="p-4 font-medium">Total</th>
              <th className="p-4 font-medium">Payment</th>
              <th className="p-4 font-medium">Status</th>
              <th className="p-4 font-medium">Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-b border-plum/5 last:border-0">
                <td className="p-4">
                  <Link
                    href={`/admin/orders/${o.id}`}
                    className="font-medium text-plum hover:underline"
                  >
                    {o.orderNumber}
                  </Link>
                </td>
                <td className="p-4">
                  <p className="text-ink/80">{o.customerName}</p>
                  <p className="text-xs text-ink/40">{o.customerPhone}</p>
                </td>
                <td className="p-4 text-ink/60">
                  {o.items.reduce((sum, i) => sum + i.quantity, 0)}
                </td>
                <td className="p-4 text-ink/70">{formatINR(Number(o.total))}</td>
                <td className="p-4">
                  <StatusBadge status={o.paymentStatus} />
                </td>
                <td className="p-4">
                  <StatusBadge status={o.orderStatus} />
                </td>
                <td className="p-4 text-ink/50">{o.createdAt.toLocaleDateString("en-IN")}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {orders.length === 0 && (
          <p className="p-8 text-center text-sm text-ink/50">No orders in this view.</p>
        )}
      </div>
    </div>
  );
}
