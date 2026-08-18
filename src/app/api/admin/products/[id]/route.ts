import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { productSchema } from "@/lib/validation";
import { serializeProduct } from "@/lib/serialize";

// This route reads from the database and must never be statically cached
// or frozen at build time — always execute fresh on every request.
export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  const product = await prisma.product.findUnique({ where: { id: params.id } });
  if (!product) return NextResponse.json({ error: "Product not found." }, { status: 404 });
  return NextResponse.json({ product: serializeProduct(product) });
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Partial update — allow updating just stock, for example, without
  // resending the whole product.
  const parsed = productSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  try {
    const product = await prisma.product.update({
      where: { id: params.id },
      data: parsed.data,
    });
    return NextResponse.json({ product: serializeProduct(product) });
  } catch (err: unknown) {
    if (isNotFoundError(err)) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }
    if (isUniqueConstraintError(err)) {
      return NextResponse.json(
        { error: "A product with this slug or SKU already exists." },
        { status: 409 }
      );
    }
    console.error("Product update failed:", err);
    return NextResponse.json({ error: "Could not update product." }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  try {
    await prisma.product.delete({ where: { id: params.id } });
    return NextResponse.json({ ok: true });
  } catch (err: unknown) {
    if (isNotFoundError(err)) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }
    if (isForeignKeyError(err)) {
      // Product has existing OrderItems referencing it — deleting would
      // corrupt historical order records. Deactivating (hide from storefront,
      // keep for order history) is the safe alternative.
      return NextResponse.json(
        {
          error:
            "This product has existing orders and cannot be deleted. Set it to inactive instead to hide it from the storefront.",
        },
        { status: 409 }
      );
    }
    console.error("Product deletion failed:", err);
    return NextResponse.json({ error: "Could not delete product." }, { status: 500 });
  }
}

function isNotFoundError(err: unknown): boolean {
  return (
    typeof err === "object" &&
    err !== null &&
    "code" in err &&
    (err as { code?: string }).code === "P2025"
  );
}

function isUniqueConstraintError(err: unknown): boolean {
  return (
    typeof err === "object" &&
    err !== null &&
    "code" in err &&
    (err as { code?: string }).code === "P2002"
  );
}

function isForeignKeyError(err: unknown): boolean {
  return (
    typeof err === "object" &&
    err !== null &&
    "code" in err &&
    (err as { code?: string }).code === "P2003"
  );
}
