import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Phone, MapPin } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatINR } from "@/lib/format";
import StatusBadge from "@/components/admin/StatusBadge";
import OrderStatusForm from "@/components/admin/OrderStatusForm";

export const dynamic = "force-dynamic";

export default async function AdminOrderDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const order = await prisma.order.findUnique({
    where: { id: params.id },
    include: { items: true },
  });
  if (!order) notFound();

  return (
    <div>
      <Link
        href="/admin/orders"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-ink/50 hover:text-plum"
      >
        <ArrowLeft size={15} /> Back to Orders
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl text-ink">{order.orderNumber}</h1>
          <p className="mt-1 text-sm text-ink/50">
            Placed {order.createdAt.toLocaleString("en-IN")}
          </p>
        </div>
        <div className="flex gap-2">
          <StatusBadge status={order.paymentStatus} />
          <StatusBadge status={order.orderStatus} />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-6">
          <div className="rounded-2xl bg-white p-5 shadow-soft sm:p-6">
            <h2 className="font-display text-lg text-ink">Customer</h2>
            <p className="mt-3 text-sm font-medium text-ink/85">{order.customerName}</p>
            <p className="mt-1.5 flex items-center gap-1.5 text-sm text-ink/60">
              <Phone size={13} /> {order.customerPhone}
            </p>
            <p className="mt-1.5 flex items-start gap-1.5 text-sm text-ink/60">
              <MapPin size={13} className="mt-0.5 shrink-0" /> {order.customerAddress}
            </p>
            {order.notes && (
              <p className="mt-3 rounded-xl bg-lavender-50 px-3 py-2 text-sm text-ink/60">
                Note: {order.notes}
              </p>
            )}
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-soft sm:p-6">
            <h2 className="font-display text-lg text-ink">Items</h2>
            <ul className="mt-4 space-y-4">
              {order.items.map((item) => (
                <li key={item.id} className="flex gap-3 border-b border-plum/5 pb-4 last:border-0 last:pb-0">
                  <div className="relative h-16 w-[52px] shrink-0 overflow-hidden rounded-lg">
                    <Image src={item.image} alt={item.name} fill sizes="60px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-ink/85">{item.name}</p>
                    <p className="mt-0.5 text-xs text-ink/45">
                      Size: {item.size} · Qty: {item.quantity} · {formatINR(Number(item.unitPrice))} each
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold text-plum">
                    {formatINR(Number(item.lineTotal))}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-1.5 border-t border-plum/10 pt-4 text-sm">
              <div className="flex justify-between text-ink/60">
                <span>Subtotal</span>
                <span>{formatINR(Number(order.subtotal))}</span>
              </div>
              <div className="flex justify-between text-ink/60">
                <span>Shipping</span>
                <span>{formatINR(Number(order.shippingAmount))}</span>
              </div>
              <div className="flex justify-between pt-1 text-base font-semibold text-ink">
                <span>Total</span>
                <span className="text-plum">{formatINR(Number(order.total))}</span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <OrderStatusForm
            orderId={order.id}
            orderStatus={order.orderStatus}
            paymentStatus={order.paymentStatus}
          />
        </div>
      </div>
    </div>
  );
}
