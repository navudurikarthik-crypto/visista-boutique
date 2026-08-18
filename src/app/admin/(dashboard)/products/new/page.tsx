import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProductForm from "@/components/admin/ProductForm";

export default function NewProductPage() {
  return (
    <div>
      <Link
        href="/admin/products"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-ink/50 hover:text-plum"
      >
        <ArrowLeft size={15} /> Back to Products
      </Link>
      <h1 className="font-display text-2xl text-ink">Add Product</h1>
      <div className="mt-6">
        <ProductForm mode="create" />
      </div>
    </div>
  );
}
