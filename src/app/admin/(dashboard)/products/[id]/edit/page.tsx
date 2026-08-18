import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { serializeProduct } from "@/lib/serialize";
import ProductForm from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

export default async function EditProductPage({
  params,
}: {
  params: { id: string };
}) {
  const product = await prisma.product.findUnique({ where: { id: params.id } });
  if (!product) notFound();

  return (
    <div>
      <Link
        href="/admin/products"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-ink/50 hover:text-plum"
      >
        <ArrowLeft size={15} /> Back to Products
      </Link>
      <h1 className="font-display text-2xl text-ink">Edit Product</h1>
      <div className="mt-6">
        <ProductForm mode="edit" product={serializeProduct(product)} />
      </div>
    </div>
  );
}
