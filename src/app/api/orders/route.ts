import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkoutSchema } from "@/lib/validation";
import { generateOrderNumber } from "@/lib/format";
import { Prisma } from "@prisma/client";

const SHIPPING_AMOUNT = 0; // Flat/manual for v1 — courier is arranged manually per your instructions.

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { customerName, customerPhone, customerAddress, notes, items } = parsed.data;

  try {
    const order = await prisma.$transaction(async (tx) => {
      // Re-fetch authoritative product data — never trust client-supplied
      // prices or stock counts.
      const productIds = items.map((i) => i.productId);
      const products = await tx.product.findMany({
        where: { id: { in: productIds } },
      });
      const productMap = new Map(products.map((p) => [p.id, p]));

      // Track remaining stock per product as a running total across all
      // lines in THIS order — necessary because the same product can appear
      // in multiple cart lines (e.g. two different sizes), and each line's
      // check must account for quantity already claimed by earlier lines in
      // the same checkout, not just the original DB snapshot.
      const remainingStock = new Map(products.map((p) => [p.id, p.stock]));

      let subtotal = new Prisma.Decimal(0);
      const orderItemsData: Prisma.OrderItemCreateManyOrderInput[] = [];

      for (const line of items) {
        const product = productMap.get(line.productId);
        if (!product || !product.isActive) {
          throw new Error(`PRODUCT_UNAVAILABLE:${line.productId}`);
        }

        const available = remainingStock.get(line.productId) ?? 0;
        if (available < line.quantity) {
          throw new Error(`INSUFFICIENT_STOCK:${product.name}`);
        }
        remainingStock.set(line.productId, available - line.quantity);

        const lineTotal = product.price.mul(line.quantity);
        subtotal = subtotal.add(lineTotal);

        orderItemsData.push({
          productId: product.id,
          name: product.name,
          image: product.images[0] ?? "",
          size: line.size,
          quantity: line.quantity,
          unitPrice: product.price,
          lineTotal,
        });

        await tx.product.update({
          where: { id: product.id },
          data: { stock: { decrement: line.quantity } },
        });
      }

      const shippingAmount = new Prisma.Decimal(SHIPPING_AMOUNT);
      const total = subtotal.add(shippingAmount);

      const customer = await tx.customer.create({
        data: {
          name: customerName,
          phone: customerPhone,
          address: customerAddress,
        },
      });

      const created = await tx.order.create({
        data: {
          orderNumber: generateOrderNumber(),
          customerId: customer.id,
          subtotal,
          shippingAmount,
          total,
          paymentStatus: "PENDING",
          orderStatus: "NEW",
          customerName,
          customerPhone,
          customerAddress,
          notes: notes || null,
          items: { createMany: { data: orderItemsData } },
        },
        include: { items: true },
      });

      return created;
    });

    return NextResponse.json(
      {
        order: {
          id: order.id,
          orderNumber: order.orderNumber,
          subtotal: Number(order.subtotal),
          shippingAmount: Number(order.shippingAmount),
          total: Number(order.total),
          paymentStatus: order.paymentStatus,
          orderStatus: order.orderStatus,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";

    if (message.startsWith("INSUFFICIENT_STOCK:")) {
      return NextResponse.json(
        {
          error: `Not enough stock for "${message.split(":")[1]}". Please reduce the quantity and try again.`,
        },
        { status: 409 }
      );
    }
    if (message.startsWith("PRODUCT_UNAVAILABLE:")) {
      return NextResponse.json(
        { error: "One or more items in your cart are no longer available." },
        { status: 409 }
      );
    }

    console.error("Order creation failed:", err);
    return NextResponse.json(
      { error: "Something went wrong while placing your order. Please try again." },
      { status: 500 }
    );
  }
}
