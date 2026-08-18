"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, MessageCircle, Scissors, Gem, Sparkles } from "lucide-react";
import { whatsAppLink } from "@/lib/site-config";

const FEATURES = [
  { icon: Scissors, label: "Custom Stitching" },
  { icon: Gem, label: "Designer Boutique" },
  { icon: Sparkles, label: "Premium Fabrics" },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const decorY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.9], [1, 0.4]);

  // Gentle cursor parallax for floral corner accents (desktop only)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 60, damping: 20 });
  const springY = useSpring(my, { stiffness: 60, damping: 20 });
  const flowerTLx = useTransform(springX, [-1, 1], [-10, 10]);
  const flowerTLy = useTransform(springY, [-1, 1], [-10, 10]);
  const flowerBRx = useTransform(springX, [-1, 1], [10, -10]);
  const flowerBRy = useTransform(springY, [-1, 1], [10, -10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    my.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative scroll-mt-20 overflow-hidden bg-hero-gradient"
    >
      {/* Decorative floral corner — top left */}
      <motion.div
        style={{ x: flowerTLx, y: flowerTLy }}
        className="pointer-events-none absolute -left-10 -top-8 h-40 w-40 sm:h-56 sm:w-56 opacity-70"
        aria-hidden
      >
        <FloralCorner className="text-lavender-300" />
      </motion.div>

      {/* Decorative floral corner — bottom right */}
      <motion.div
        style={{ x: flowerBRx, y: flowerBRy }}
        className="pointer-events-none absolute -right-10 bottom-0 h-44 w-44 sm:h-64 sm:w-64 rotate-180 opacity-60"
        aria-hidden
      >
        <FloralCorner className="text-gold-light" />
      </motion.div>

      <div className="container-max section-padding relative grid grid-cols-1 items-center gap-14 py-16 sm:py-20 lg:grid-cols-2 lg:gap-10 lg:py-28">
        {/* Text content */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative z-10 max-w-xl"
        >
          <motion.p
            variants={item}
            className="mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.3em] text-plum/60"
          >
            <span className="h-px w-6 bg-gold" />
            Boutique &amp; Atelier
          </motion.p>

          <h1 className="font-display text-[2.6rem] leading-[1.08] text-ink sm:text-6xl lg:text-[3.4rem] xl:text-[3.75rem]">
            <motion.span variants={item} className="block font-medium">
              Crafted with
            </motion.span>
            <motion.span
              variants={item}
              className="block bg-gradient-to-r from-plum via-lavender-500 to-plum bg-clip-text font-semibold italic text-transparent"
            >
              Elegance.
            </motion.span>
            <motion.span variants={item} className="block font-medium">
              Designed for You.
            </motion.span>
          </h1>

          <motion.div variants={item} className="flourish my-6 justify-start">
            <span className="text-sm">✦</span>
          </motion.div>

          <motion.p
            variants={item}
            className="max-w-md font-body text-[15px] leading-relaxed text-ink/65 sm:text-base"
          >
            Premium fabrics. Exclusive designs.
            <br className="hidden sm:block" />
            Perfectly stitched for you.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a href="#collections" className="btn-primary group">
              Explore Collection
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a
              href={whatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary group"
            >
              <MessageCircle
                size={16}
                className="text-[#25D366] transition-transform duration-300 group-hover:scale-110"
              />
              Chat on WhatsApp
            </a>
          </motion.div>

          <motion.ul
            variants={item}
            className="mt-11 flex flex-wrap items-center gap-x-7 gap-y-4"
          >
            {FEATURES.map(({ icon: Icon, label }, i) => (
              <li key={label} className="flex items-center gap-2">
                {i !== 0 && (
                  <span className="mr-5 hidden h-8 w-px bg-plum/10 sm:block" />
                )}
                <Icon size={18} strokeWidth={1.5} className="text-gold-dark" />
                <span className="text-[13px] font-medium text-ink/70 sm:text-sm">
                  {label}
                </span>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Visual */}
        <motion.div
          style={{ y: imageY, opacity: fadeOut }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative z-10 mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-lifted ring-1 ring-white/60">
            <Image
              src="/images/hero-visual.jpg"
              alt="Visista by Neelu — bespoke boutique craftsmanship"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-plum/25 via-transparent to-transparent" />
          </div>

          {/* Floating glass chip — rating */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: decorY }}
            className="absolute -left-5 bottom-7 flex items-center gap-3 rounded-2xl bg-white/85 px-4 py-3 shadow-lifted backdrop-blur-md sm:-left-8 sm:px-5 sm:py-4"
          >
            <div className="flex -space-x-2">
              {["#E6D2F5", "#C9A227", "#4A1D63"].map((c, idx) => (
                <span
                  key={idx}
                  className="h-7 w-7 rounded-full border-2 border-white"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-ink">@visista_by_neelu</p>
              <p className="text-xs text-ink/55">2,479 followers on Instagram</p>
            </div>
          </motion.div>

          {/* Floating glass chip — bespoke */}
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -right-4 top-6 rounded-2xl bg-white/85 px-4 py-3 text-center shadow-lifted backdrop-blur-md sm:-right-6"
          >
            <p className="font-display text-lg leading-none text-plum">15+</p>
            <p className="mt-1 text-[11px] font-medium uppercase tracking-wide text-ink/55">
              Years Craft
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function FloralCorner({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g stroke="currentColor" strokeWidth="1.2" opacity="0.8">
        <path d="M10 10 C 60 20, 90 60, 80 110" />
        <path d="M10 10 C 20 60, 60 90, 110 80" />
      </g>
      {[
        { cx: 24, cy: 24, r: 16 },
        { cx: 54, cy: 16, r: 11 },
        { cx: 16, cy: 54, r: 11 },
        { cx: 52, cy: 52, r: 9 },
      ].map((c, i) => (
        <circle
          key={i}
          cx={c.cx}
          cy={c.cy}
          r={c.r}
          fill="currentColor"
          fillOpacity={0.16}
          stroke="currentColor"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}
