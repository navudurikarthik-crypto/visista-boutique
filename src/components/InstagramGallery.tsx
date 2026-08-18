"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";

const IG_HANDLE = "visista_by_neelu";
const IG_URL = `https://instagram.com/${IG_HANDLE}`;

const GALLERY_IMAGES = [
  "/images/instagram/1.jpg",
  "/images/instagram/2.jpg",
  "/images/instagram/3.jpg",
  "/images/instagram/4.jpg",
  "/images/instagram/5.jpg",
  "/images/instagram/6.jpg",
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, scale: 0.92 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function InstagramGallery() {
  return (
    <section className="bg-ivory py-16 sm:py-20 lg:py-24">
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-display text-3xl text-ink sm:text-4xl">
            Follow Us On Instagram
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
          className="mt-10 grid grid-cols-3 gap-2.5 sm:gap-3 md:grid-cols-4 lg:grid-cols-7"
        >
          {GALLERY_IMAGES.map((src, i) => (
            <motion.a
              key={src}
              href={IG_URL}
              target="_blank"
              rel="noopener noreferrer"
              variants={item}
              className={`group relative aspect-square overflow-hidden rounded-xl shadow-soft ${
                i === 4 ? "hidden lg:block" : ""
              } ${i === 5 ? "hidden md:block" : ""}`}
            >
              <Image
                src={src}
                alt="Visista by Neelu on Instagram"
                fill
                sizes="(min-width: 1024px) 13vw, 30vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-plum/0 transition-colors duration-300 group-hover:bg-plum/40">
                <Instagram
                  size={20}
                  className="text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </div>
            </motion.a>
          ))}

          <motion.a
            href={IG_URL}
            target="_blank"
            rel="noopener noreferrer"
            variants={item}
            className="group relative flex aspect-square flex-col items-center justify-center gap-2 rounded-xl bg-plum p-3 text-center shadow-soft transition-all duration-300 hover:bg-plum-light hover:shadow-lifted"
          >
            <Instagram
              size={22}
              className="text-white transition-transform duration-300 group-hover:scale-110"
            />
            <p className="text-[11px] font-medium leading-snug text-white/90 sm:text-xs">
              @{IG_HANDLE}
            </p>
            <span className="text-[10px] text-white/60 sm:text-[11px]">
              Follow Us
            </span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
