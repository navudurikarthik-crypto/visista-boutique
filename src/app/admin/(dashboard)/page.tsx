import Link from "next/link";
import { Package, ClipboardList, AlertTriangle, IndianRupee } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatINR } from "@/lib/format";
import StatusBadge from "@/components/admin/StatusBadge";

export const dynamic = "force-dynamic";

export default async function AdminDashboardHome() {
  const [productCount, activeProductCount, lowStockCount, orderCount, newOrderCount, orders] =
    await Promise.all([
      prisma.product.count(),
      prisma.product.count({ where: { isActive: true } }),
      prisma.product.count({ where: { stock: { lte: 5 }, isActive: true } }),
      prisma.order.count(),
      prisma.order.count({ where: { orderStatus: "NEW" } }),
      prisma.order.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        select: {
          id: true,
          orderNumber: true,
          customerName: true,
          total: true,
          orderStatus: true,
          createdAt: true,
        },
      }),
    ]);

  const revenue = await prisma.order.aggregate({
    where: { paymentStatus: "PAID" },
    _sum: { total: true },
  });

  return (
    <div>
      <h1 className="font-display text-2xl text-ink">Dashboard</h1>
      <p className="mt-1 text-sm text-ink/50">Overview of your store</p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={Package}
          label="Active Products"
          value={`${activeProductCount} / ${productCount}`}
          href="/admin/products"
        />
        <StatCard
          icon={ClipboardList}
          label="Total Orders"
          value={String(orderCount)}
          sub={newOrderCount > 0 ? `${newOrderCount} new` : undefined}
          href="/admin/orders"
        />
        <StatCard
          icon={AlertTriangle}
          label="Low Stock (≤5)"
          value={String(lowStockCount)}
          href="/admin/products"
          warn={lowStockCount > 0}
        />
        <StatCard
          icon={IndianRupee}
          label="Revenue (Paid Orders)"
          value={formatINR(Number(revenue._sum.total ?? 0))}
        />
      </div>

      <div className="mt-8 rounded-2xl bg-white p-5 shadow-soft sm:p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg text-ink">Recent Orders</h2>
          <Link href="/admin/orders" className="text-sm font-medium text-plum hover:underline">
            View all
          </Link>
        </div>

        {orders.length === 0 ? (
          <p className="mt-6 text-sm text-ink/50">No orders yet.</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-plum/10 text-xs uppercase tracking-wide text-ink/40">
                  <th className="pb-2 pr-4 font-medium">Order</th>
                  <th className="pb-2 pr-4 font-medium">Customer</th>
                  <th className="pb-2 pr-4 font-medium">Total</th>
                  <th className="pb-2 pr-4 font-medium">Status</th>
                  <th className="pb-2 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} className="border-b border-plum/5 last:border-0">
                    <td className="py-3 pr-4">
                      <Link
                        href={`/admin/orders/${o.id}`}
                        className="font-medium text-plum hover:underline"
                      >
                        {o.orderNumber}
                      </Link>
                    </td>
                    <td className="py-3 pr-4 text-ink/70">{o.customerName}</td>
                    <td className="py-3 pr-4 text-ink/70">{formatINR(Number(o.total))}</td>
                    <td className="py-3 pr-4">
                      <StatusBadge status={o.orderStatus} />
                    </td>
                    <td className="py-3 text-ink/50">
                      {o.createdAt.toLocaleDateString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
  href,
  warn,
}: {
  icon: typeof Package;
  label: string;
  value: string;
  sub?: string;
  href?: string;
  warn?: boolean;
}) {
  const content = (
    <div className="rounded-2xl bg-white p-5 shadow-soft transition-shadow hover:shadow-card">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-full ${
          warn ? "bg-red-50" : "bg-lavender-50"
        }`}
      >
        <Icon size={18} className={warn ? "text-red-500" : "text-plum"} />
      </div>
      <p className="mt-3 text-xs font-medium uppercase tracking-wide text-ink/45">{label}</p>
      <p className="mt-1 font-display text-2xl text-ink">{value}</p>
      {sub && <p className="mt-0.5 text-xs font-medium text-gold-dark">{sub}</p>}
    </div>
  );
  return href ? <Link href={href}>{content}</Link> : content;
}
