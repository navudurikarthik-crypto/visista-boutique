import { z } from "zod";

export const checkoutSchema = z.object({
  customerName: z.string().trim().min(2, "Please enter your full name."),
  customerPhone: z
    .string()
    .trim()
    .regex(/^[0-9+\s-]{7,15}$/, "Please enter a valid phone number."),
  customerAddress: z
    .string()
    .trim()
    .min(10, "Please enter your full delivery address."),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        size: z.string().min(1),
        quantity: z.number().int().min(1).max(20),
      })
    )
    .min(1, "Your cart is empty."),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;

export const productSchema = z.object({
  name: z.string().trim().min(2, "Name is required."),
  slug: z
    .string()
    .trim()
    .min(2, "Slug is required.")
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers and hyphens only."),
  description: z.string().trim().min(10, "Description is required."),
  price: z.number().positive("Price must be greater than 0."),
  category: z.string().trim().min(1, "Category is required."),
  images: z.array(z.string().min(1)).min(1, "At least one image is required."),
  sizes: z.array(z.string().min(1)).min(1, "At least one size is required."),
  sku: z.string().trim().min(1, "SKU is required."),
  stock: z.number().int().min(0, "Stock cannot be negative."),
  isNew: z.boolean().default(false),
  isActive: z.boolean().default(true),
});

export type ProductInput = z.infer<typeof productSchema>;

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

export const orderStatusUpdateSchema = z.object({
  orderStatus: z
    .enum(["NEW", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"])
    .optional(),
  paymentStatus: z.enum(["PENDING", "PAID", "FAILED", "REFUNDED"]).optional(),
});
