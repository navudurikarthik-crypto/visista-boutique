"use client";

import { motion } from "framer-motion";
import { Scissors, Palette, Layers, Heart, type LucideIcon } from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const FEATURES: Feature[] = [
  {
    icon: Scissors,
    title: "Custom Stitching",
    description: "Perfect fit, tailored just for you.",
  },
  {
    icon: Palette,
    title: "Exclusive Designs",
    description: "Unique styles you won't find anywhere else.",
  },
  {
    icon: Layers,
    title: "Premium Fabrics",
    description: "Handpicked fabrics for elegance & comfort.",
  },
  {
    icon: Heart,
    title: "Personalized Service",
    description: "Your style, your story, our priority.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function WhyChoose() {
  return (
    <section className="bg-ivory-light py-16 sm:py-20 lg:py-24">
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-display text-3xl text-ink sm:text-4xl">
            Why Choose Visista?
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
          className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4"
        >
          {FEATURES.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title}
              variants={item}
              className="group relative flex flex-col items-center px-4 text-center"
            >
              {i !== 0 && (
                <span className="absolute -left-4 top-3 hidden h-16 w-px bg-plum/10 lg:block" />
              )}
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-lavender-50 shadow-soft transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-lavender-100 group-hover:shadow-card">
                <Icon
                  size={30}
                  strokeWidth={1.4}
                  className="text-plum transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <h3 className="mt-5 font-display text-lg text-ink">{title}</h3>
              <p className="mt-2 max-w-[190px] text-sm leading-relaxed text-ink/60">
                {description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
