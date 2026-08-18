import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { serializeProduct } from "@/lib/serialize";
import { formatINR } from "@/lib/format";
import AddToCartForm from "@/components/AddToCartForm";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const dynamic = "force-dynamic";

async function getProduct(slug: string) {
  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product || !product.isActive) return null;
  return serializeProduct(product);
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const product = await getProduct(params.slug);
  if (!product) return { title: "Product Not Found | Visista by Neelu" };
  return {
    title: `${product.name} | Visista by Neelu`,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = await getProduct(params.slug);
  if (!product) notFound();

  return (
    <main>
      <Navbar />

      <section className="bg-ivory py-10 sm:py-14">
        <div className="container-max section-padding">
          <nav className="mb-8 flex items-center gap-1.5 text-xs text-ink/45 sm:text-sm">
            <Link href="/" className="hover:text-plum">Home</Link>
            <ChevronRight size={13} />
            <Link href="/#new-arrivals" className="hover:text-plum">
              New Arrivals
            </Link>
            <ChevronRight size={13} />
            <span className="text-ink/70">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-card">
              <Image
                src={product.images[0] ?? "/images/hero-visual.jpg"}
                alt={product.name}
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
              {product.isNew && (
                <span className="absolute left-4 top-4 rounded-full bg-plum px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-sm">
                  New
                </span>
              )}
            </div>

            <div className="lg:pt-2">
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-gold-dark">
                {product.category}
              </p>
              <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-3 font-display text-2xl font-semibold text-plum">
                {formatINR(product.price)}
              </p>

              <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-ink/65">
                {product.description}
              </p>

              <div className="mt-4 text-sm text-ink/50">
                SKU: <span className="text-ink/70">{product.sku}</span>
              </div>

              <div className="mt-8 max-w-sm">
                <AddToCartForm product={product} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
