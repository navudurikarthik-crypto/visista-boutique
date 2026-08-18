"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Phone, MessageCircle, Clock, ExternalLink } from "lucide-react";
import {
  STORE_ADDRESS,
  PHONE_DISPLAY as PHONE_NUMBER,
  PHONE_HREF,
  MAPS_HREF,
  STORE_HOURS_WEEKDAY,
  STORE_HOURS_SUNDAY,
  whatsAppLink,
} from "@/lib/site-config";

const WHATSAPP_HREF = whatsAppLink();

const DETAILS = [
  {
    icon: MapPin,
    label: "Visit Our Store",
    value: "Visista by Neelu",
    sub: STORE_ADDRESS,
    href: MAPS_HREF,
    external: true,
  },
  {
    icon: Phone,
    label: "Call Us",
    value: PHONE_NUMBER,
    sub: undefined,
    href: PHONE_HREF,
    external: false,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: PHONE_NUMBER,
    sub: undefined,
    href: WHATSAPP_HREF,
    external: true,
    cta: "Chat Now",
  },
  {
    icon: Clock,
    label: "Store Timings",
    value: STORE_HOURS_WEEKDAY,
    sub: STORE_HOURS_SUNDAY,
    href: undefined,
    external: false,
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 bg-lavender-50 py-16 sm:py-20 lg:py-24">
      <div className="container-max section-padding">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-display text-3xl text-ink sm:text-4xl">
            Visit Us / Get In Touch
          </h2>
          <div className="flourish mt-4">
            <span className="text-sm">✦</span>
          </div>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-stretch lg:gap-8">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2"
          >
            {DETAILS.map(({ icon: Icon, label, value, sub, href, external, cta }) => {
              const content = (
                <>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-lavender-100 transition-colors duration-300 group-hover:bg-lavender-200">
                    <Icon size={20} strokeWidth={1.6} className="text-plum" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wide text-ink/45">
                      {label}
                    </p>
                    <p className="mt-1 truncate text-sm font-medium text-ink/85 sm:text-[15px]">
                      {value}
                    </p>
                    {sub && (
                      <p className="mt-0.5 text-xs text-ink/55 sm:text-sm">{sub}</p>
                    )}
                    {cta && (
                      <span className="mt-2 inline-block rounded-full bg-plum px-4 py-1.5 text-xs font-medium text-white transition-colors group-hover:bg-plum-light">
                        {cta}
                      </span>
                    )}
                  </div>
                </>
              );

              return (
                <motion.div
                  key={label}
                  variants={item}
                  className="group flex items-start gap-4 rounded-2xl bg-white p-5 shadow-soft transition-shadow duration-300 hover:shadow-card"
                >
                  {href ? (
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="flex items-start gap-4"
                    >
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </motion.div>
              );
            })}
          </motion.div>

          <motion.a
            href={MAPS_HREF}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="group relative block min-h-[260px] overflow-hidden rounded-2xl shadow-card"
          >
            <Image
              src="/images/contact-map.jpg"
              alt="Map to Visista by Neelu store location"
              fill
              sizes="(min-width: 1024px) 35vw, 90vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/10" />
            <span className="absolute bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-medium text-plum shadow-lifted">
              View on Google Maps
              <ExternalLink size={14} />
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
