"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useCategoryFilter, type Category } from "@/components/CategoryFilterProvider";

type Collection = {
  title: string;
  image: string;
  href: string;
  category?: Category;
};

const COLLECTIONS: Collection[] = [
  { title: "Sarees", image: "/images/collections/sarees.jpg", href: "#new-arrivals", category: "Sarees" },
  { title: "Lehengas", image: "/images/collections/lehengas.jpg", href: "#new-arrivals", category: "Lehengas" },
  { title: "Designer Gowns", image: "/images/collections/gowns.jpg", href: "#new-arrivals", category: "Designer Gowns" },
  { title: "Custom Stitching", image: "/images/collections/stitching.jpg", href: "#contact" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function FeaturedCollections() {
  const { setCategory } = useCategoryFilter();

  return (
    <section id="collections" className="scroll-mt-20 bg-ivory py-16 sm:py-20 lg:py-24">
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-display text-3xl text-ink sm:text-4xl">
            Featured Collections
          </h2>
          <div className="flourish mt-4">
            <span className="text-sm">✦</span>
          </div>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
        >
          {COLLECTIONS.map((c) => (
            <motion.div
              key={c.title}
              variants={item}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl shadow-soft transition-shadow duration-300 hover:shadow-lifted"
            >
              <Image
                src={c.image}
                alt={c.title}
                fill
                sizes="(min-width: 1024px) 22vw, 45vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent transition-opacity duration-300 group-hover:from-plum/80" />

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <h3 className="font-display text-lg text-white sm:text-xl">
                  {c.title}
                </h3>
                <Link
                  href={c.href}
                  onClick={() => {
                    if (c.category) setCategory(c.category);
                  }}
                  className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-medium text-plum shadow-sm backdrop-blur-sm transition-all duration-300 hover:gap-2.5 hover:bg-white sm:text-sm"
                >
                  Explore
                  <ArrowRight size={13} />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
