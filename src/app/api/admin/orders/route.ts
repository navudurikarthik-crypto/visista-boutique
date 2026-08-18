import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";

// This route reads from the database and must never be statically cached
// or frozen at build time — always execute fresh on every request.
export const dynamic = "force-dynamic";

const VALID_STATUSES = [
  "NEW",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
] as const;
type OrderStatusValue = (typeof VALID_STATUSES)[number];

function isOrderStatus(value: string): value is OrderStatusValue {
  return (VALID_STATUSES as readonly string[]).includes(value);
}

export async function GET(request: NextRequest) {
  const status = request.nextUrl.searchParams.get("status");

  const where: Prisma.OrderWhereInput =
    status && status !== "ALL" && isOrderStatus(status) ? { orderStatus: status } : {};

  const orders = await prisma.order.findMany({
    where,
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({
    orders: orders.map((o) => ({
      id: o.id,
      orderNumber: o.orderNumber,
      customerName: o.customerName,
      customerPhone: o.customerPhone,
      itemCount: o.items.reduce((sum, i) => sum + i.quantity, 0),
      total: Number(o.total),
      paymentStatus: o.paymentStatus,
      orderStatus: o.orderStatus,
      createdAt: o.createdAt.toISOString(),
    })),
  });
}

