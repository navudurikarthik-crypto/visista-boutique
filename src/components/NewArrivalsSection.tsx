import { prisma } from "@/lib/prisma";
import { serializeProduct } from "@/lib/serialize";
import NewArrivals from "@/components/NewArrivals";

export default async function NewArrivalsSection() {
  const products = await prisma.product.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "desc" },
  });

  return <NewArrivals products={products.map(serializeProduct)} />;
}
