/**
 * Visista by Neelu — local inventory seed
 *
 * This replaces the old starter/sample products with the current catalogue.
 * Prices and stock are temporary placeholders until the real inventory is entered.
 *
 * Run with:
 *   npm run db:seed
 */
import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/password";

const prisma = new PrismaClient();

const PRODUCTS = [
  {
    name: "Abstract Print Dress",
    slug: "abstract-print-dress",
    description: "A statement abstract-print dress with a relaxed silhouette, suitable for casual and occasion wear.",
    price: 4499,
    category: "Designer Gowns",
    images: ["/images/new-arrivals/abstract-print-dress.jpg"],
    sizes: ["S", "M", "L", "XL"],
    sku: "VIS-GWN-001",
    stock: 5,
    isNew: true,
  },
  {
    name: "Black Pleated Gown",
    slug: "black-pleated-gown",
    description: "An elegant black pleated gown with a flowing silhouette for evening and occasion wear.",
    price: 5999,
    category: "Designer Gowns",
    images: ["/images/new-arrivals/black-pleated-gown.jpg"],
    sizes: ["S", "M", "L", "XL"],
    sku: "VIS-GWN-002",
    stock: 5,
    isNew: true,
  },
  {
    name: "Blue Gold Lehenga",
    slug: "blue-gold-lehenga",
    description: "A blue lehenga set with gold detailing and a traditional festive finish.",
    price: 8999,
    category: "Lehengas",
    images: ["/images/new-arrivals/blue-gold-lehenga.jpg"],
    sizes: ["S", "M", "L", "XL"],
    sku: "VIS-LEH-001",
    stock: 5,
    isNew: true,
  },
  {
    name: "Brown Brocade Dress",
    slug: "brown-brocade-dress",
    description: "A rich brown brocade dress with metallic detailing and a classic festive silhouette.",
    price: 5499,
    category: "Designer Gowns",
    images: ["/images/new-arrivals/brown-brocade-dress.jpg"],
    sizes: ["S", "M", "L", "XL"],
    sku: "VIS-GWN-003",
    stock: 5,
    isNew: true,
  },
  {
    name: "Green Red Saree",
    slug: "green-red-saree",
    description: "A festive green and red saree with a contrasting border, ideal for traditional occasions.",
    price: 4999,
    category: "Sarees",
    images: ["/images/new-arrivals/green-red-lehenga.jpg"],
    sizes: ["Free Size"],
    sku: "VIS-SAR-001",
    stock: 5,
    isNew: true,
  },
  {
    name: "Magenta Embroidered Blouse",
    slug: "magenta-embroidered-blouse",
    description: "A richly embroidered magenta blouse with a statement back design.",
    price: 2499,
    category: "Sarees",
    images: ["/images/new-arrivals/magenta-embroidered-blouse.jpg"],
    sizes: ["S", "M", "L", "XL"],
    sku: "VIS-SAR-002",
    stock: 5,
    isNew: true,
  },
  {
    name: "Mint Embroidered Dress",
    slug: "mint-embroidered-dress",
    description: "A soft mint embroidered dress with delicate detailing and a flowing silhouette.",
    price: 4999,
    category: "Designer Gowns",
    images: ["/images/new-arrivals/mint-embroidered-dress.jpg"],
    sizes: ["S", "M", "L", "XL"],
    sku: "VIS-GWN-004",
    stock: 5,
    isNew: true,
  },
  {
    name: "Navy Pink Saree",
    slug: "navy-pink-saree",
    description: "A navy and pink saree with a bold contrasting border and traditional drape.",
    price: 4999,
    category: "Sarees",
    images: ["/images/new-arrivals/navy-pink-lehenga.jpg"],
    sizes: ["Free Size"],
    sku: "VIS-SAR-003",
    stock: 5,
    isNew: true,
  },
  {
    name: "Orange Anarkali",
    slug: "orange-anarkali",
    description: "A vibrant orange Anarkali with embroidered detailing, designed for festive occasions.",
    price: 4499,
    category: "Designer Gowns",
    images: ["/images/new-arrivals/orange-anarkali.jpg"],
    sizes: ["S", "M", "L", "XL"],
    sku: "VIS-GWN-005",
    stock: 5,
    isNew: true,
  },
  {
    name: "Peach Printed Dress",
    slug: "peach-printed-dress",
    description: "A soft peach printed dress with a graceful silhouette for daytime and festive wear.",
    price: 3999,
    category: "Designer Gowns",
    images: ["/images/new-arrivals/peach-printed-dress.jpg"],
    sizes: ["S", "M", "L", "XL"],
    sku: "VIS-GWN-006",
    stock: 5,
    isNew: true,
  },
  {
    name: "Pink Floral Dress",
    slug: "pink-floral-dress",
    description: "A bright floral dress featuring a colorful print and an easy flowing silhouette.",
    price: 3999,
    category: "Designer Gowns",
    images: ["/images/new-arrivals/pink-floral-dress.jpg"],
    sizes: ["S", "M", "L", "XL"],
    sku: "VIS-GWN-007",
    stock: 5,
    isNew: true,
  },
  {
    name: "Pink Navy Saree",
    slug: "pink-navy-saree",
    description: "A striking pink and navy saree with detailed border work and a coordinated blouse.",
    price: 4999,
    category: "Sarees",
    images: [
      "/images/new-arrivals/pink-navy-saree.jpg",
      "/images/new-arrivals/pink-navy-saree-detail.jpg",
    ],
    sizes: ["Free Size"],
    sku: "VIS-SAR-004",
    stock: 5,
    isNew: true,
  },
  {
    name: "Powder Blue Pleated Dress",
    slug: "powder-blue-pleated-dress",
    description: "A graceful powder-blue pleated dress with a flowing floor-length silhouette.",
    price: 4499,
    category: "Designer Gowns",
    images: ["/images/new-arrivals/powder-blue-pleated-dress.jpg"],
    sizes: ["S", "M", "L", "XL"],
    sku: "VIS-GWN-008",
    stock: 5,
    isNew: true,
  },
  {
    name: "Purple Printed Dress",
    slug: "purple-printed-dress",
    description: "A vibrant purple printed dress with traditional-inspired detailing.",
    price: 3999,
    category: "Designer Gowns",
    images: ["/images/new-arrivals/purple-printed-dress.jpg"],
    sizes: ["S", "M", "L", "XL"],
    sku: "VIS-GWN-009",
    stock: 5,
    isNew: true,
  },
  {
    name: "Red Banarasi Lehenga",
    slug: "red-banarasi-lehenga",
    description: "A classic red Banarasi-style lehenga with traditional gold detailing.",
    price: 8999,
    category: "Lehengas",
    images: ["/images/new-arrivals/red-banarasi-lehenga.jpg"],
    sizes: ["S", "M", "L", "XL"],
    sku: "VIS-LEH-002",
    stock: 5,
    isNew: true,
  },
  {
    name: "Turquoise Embroidered Set",
    slug: "turquoise-embroidered-set",
    description: "A bright turquoise embroidered set with a coordinated festive finish.",
    price: 4499,
    category: "Designer Gowns",
    images: ["/images/new-arrivals/turquoise-embroidered-set.jpg"],
    sizes: ["S", "M", "L", "XL"],
    sku: "VIS-GWN-010",
    stock: 5,
    isNew: true,
  },
  {
    name: "White Yellow Floral Dress",
    slug: "white-yellow-floral-dress",
    description: "A white and yellow floral dress with a fresh, elegant silhouette.",
    price: 3999,
    category: "Designer Gowns",
    images: ["/images/new-arrivals/white-yellow-floral-dress.jpg"],
    sizes: ["S", "M", "L", "XL"],
    sku: "VIS-GWN-011",
    stock: 5,
    isNew: true,
  },
  {
    name: "Yellow Floral Anarkali",
    slug: "yellow-floral-anarkali",
    description: "A cheerful yellow floral Anarkali with a flowing silhouette for festive occasions.",
    price: 4499,
    category: "Designer Gowns",
    images: ["/images/new-arrivals/yellow-floral-anarkali.jpg"],
    sizes: ["S", "M", "L", "XL"],
    sku: "VIS-GWN-012",
    stock: 5,
    isNew: true,
  },
];

// These are the old starter records already present in the local database.
const LEGACY_SKUS = [
  "VIS-PURPLE-001",
  "VIS-SAR-001",
  "VIS-LEH-001",
  "VIS-GWN-001",
  "VIS-LEH-002",
  "VIS-SAR-002",
  "VIS-GWN-002",
];

async function main() {
  console.log("Syncing Visista catalogue...");

  // Remove the old sample inventory. This is safe for the current local
  // development database as long as no test orders reference these products.
  const deleted = await prisma.product.deleteMany({
    where: { sku: { in: LEGACY_SKUS } },
  });
  console.log(`Removed ${deleted.count} old starter products.`);

  for (const product of PRODUCTS) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    });
  }

  console.log(`Synced ${PRODUCTS.length} products using all 19 supplied photos.`);

  const adminEmail = process.env.SEED_ADMIN_EMAIL;
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  const adminName = process.env.SEED_ADMIN_NAME || "Admin";

  if (!adminEmail || !adminPassword) {
    console.warn("SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD not set — skipping admin creation.");
    return;
  }

  const existing = await prisma.admin.findUnique({ where: { email: adminEmail } });

  if (existing) {
    console.log(`Admin account for ${adminEmail} already exists — skipping.`);
    return;
  }

  const passwordHash = await hashPassword(adminPassword);

  await prisma.admin.create({
    data: {
      email: adminEmail,
      passwordHash,
      name: adminName,
    },
  });

  console.log(`Created admin account for ${adminEmail}.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
