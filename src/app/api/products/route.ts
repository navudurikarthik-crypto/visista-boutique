import { NextResponse, type NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { serializeProduct } from "@/lib/serialize";

// This route reads from the database and must never be statically cached
// or frozen at build time — always execute fresh on every request.
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const category = request.nextUrl.searchParams.get("category");

  const products = await prisma.product.findMany({
    where: {
      isActive: true,
      ...(category && category !== "All" ? { category } : {}),
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({
    products: products.map(serializeProduct),
  });
}
