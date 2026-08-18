import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatINR } from "@/lib/format";
import { whatsAppLink } from "@/lib/site-config";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MessageCircle } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function OrderConfirmationPage({
  params,
}: {
  params: { orderNumber: string };
}) {
  const order = await prisma.order.findUnique({
    where: { orderNumber: params.orderNumber },
    include: { items: true },
  });

  if (!order) notFound();

  const whatsAppMessage = [
    `Hi Visista by Neelu! I've just placed an order.`,
    ``,
    `Order Number: ${order.orderNumber}`,
    ...order.items.map(
      (item) => `- ${item.name} (${item.size} x${item.quantity}) — ${formatINR(Number(item.lineTotal))}`
    ),
    ``,
    `Total: ${formatINR(Number(order.total))}`,
    `Name: ${order.customerName}`,
    `Delivery Address: ${order.customerAddress}`,
    ``,
    `Could you please confirm availability and delivery details?`,
  ].join("\n");

  return (
    <main>
      <Navbar />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="container-max section-padding max-w-2xl">
          <div className="rounded-2xl bg-white p-7 text-center shadow-card sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-lavender-50">
              <CheckCircle2 size={34} className="text-plum" />
            </div>
            <h1 className="mt-5 font-display text-2xl text-ink sm:text-3xl">
              Order Placed Successfully
            </h1>
            <p className="mt-2 text-sm text-ink/55">
              Order Number:{" "}
              <span className="font-semibold text-plum">{order.orderNumber}</span>
            </p>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink/60">
              Thank you, {order.customerName}. Our team will reach out to you at{" "}
              <span className="font-medium text-ink/80">{order.customerPhone}</span>{" "}
              shortly to confirm availability, pricing and delivery. Payment is
              collected manually — nothing has been charged yet.
            </p>

            <div className="mt-8 space-y-4 text-left">
              {order.items.map((item) => (
                <div key={item.id} className="flex gap-3 border-b border-plum/5 pb-4">
                  <div className="relative h-16 w-[52px] shrink-0 overflow-hidden rounded-lg">
                    <Image src={item.image} alt={item.name} fill sizes="60px" className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-ink/85">{item.name}</p>
                    <p className="mt-0.5 text-xs text-ink/45">
                      Size: {item.size} · Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold text-plum">
                    {formatINR(Number(item.lineTotal))}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-1.5 text-left text-sm">
              <div className="flex justify-between text-ink/60">
                <span>Subtotal</span>
                <span>{formatINR(Number(order.subtotal))}</span>
              </div>
              <div className="flex justify-between text-ink/60">
                <span>Shipping</span>
                <span>
                  {Number(order.shippingAmount) === 0
                    ? "Arranged manually"
                    : formatINR(Number(order.shippingAmount))}
                </span>
              </div>
              <div className="flex justify-between pt-2 text-base font-semibold text-ink">
                <span>Total</span>
                <span className="text-plum">{formatINR(Number(order.total))}</span>
              </div>
            </div>

            <a
              href={whatsAppLink(whatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lifted sm:w-auto"
            >
              <MessageCircle size={18} />
              Confirm via WhatsApp
            </a>
            <p className="mt-3 text-xs text-ink/45">
              Tap above to send us your order on WhatsApp — it's the fastest way to confirm delivery.
            </p>

            <Link href="/" className="btn-primary mt-4 justify-center">
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
