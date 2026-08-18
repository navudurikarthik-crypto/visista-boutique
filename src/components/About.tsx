"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 items-center gap-8 sm:grid-cols-[0.9fr_1.1fr] sm:gap-6"
    >
      <div className="group relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl shadow-card sm:max-w-none">
        <Image
          src="/images/about-boutique.jpg"
          alt="Inside the Visista by Neelu boutique atelier"
          fill
          sizes="(min-width: 1024px) 24vw, 80vw"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 ring-1 ring-inset ring-white/40" />
      </div>

      <div>
        <h2 className="font-display text-3xl text-ink sm:text-[2.2rem]">
          About Visista
        </h2>
        <div className="flourish mt-4 justify-start">
          <span className="text-sm">✦</span>
        </div>
        <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink/65">
          At Visista by Neelu, we believe every outfit tells a story. Our
          passion is to bring your dream look to life with exquisite
          designs, premium fabrics, and the perfect fit.
        </p>
        <Link href="#contact" className="btn-primary group mt-7">
          Know More About Us
          <ArrowRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </motion.div>
  );
}
