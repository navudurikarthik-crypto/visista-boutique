import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import OrderProvider from "@/components/OrderProvider";
import CategoryFilterProvider from "@/components/CategoryFilterProvider";
import CartProvider from "@/components/CartProvider";
import CartDrawerProvider from "@/components/CartDrawerProvider";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Visista by Neelu | Crafted with Elegance, Designed for You",
  description:
    "Premium fabrics, exclusive designs, perfectly stitched for you. Custom stitching, designer boutique and premium fabrics from Visista by Neelu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable}`}>
      <body>
        <CategoryFilterProvider>
          <CartProvider>
            <CartDrawerProvider>
              <OrderProvider>{children}</OrderProvider>
            </CartDrawerProvider>
          </CartProvider>
        </CategoryFilterProvider>
      </body>
    </html>
  );
}
