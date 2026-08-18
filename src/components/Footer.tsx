import Link from "next/link";
import { Instagram, Facebook, Youtube, MessageCircle } from "lucide-react";
import { INSTAGRAM_URL, FACEBOOK_URL, YOUTUBE_URL, whatsAppLink } from "@/lib/site-config";

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Collections", href: "#collections" },
  { label: "New Arrivals", href: "#new-arrivals" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const COLLECTION_LINKS = [
  { label: "Sarees", href: "#collections" },
  { label: "Lehengas", href: "#collections" },
  { label: "Designer Gowns", href: "#collections" },
  { label: "Custom Stitching", href: "#contact" },
];

const CUSTOMER_CARE_LINKS = [
  { label: "FAQs", href: "#contact" },
  { label: "Shipping & Delivery", href: "#contact" },
  { label: "Returns & Exchange", href: "#contact" },
  { label: "Privacy Policy", href: "#contact" },
  { label: "Terms & Conditions", href: "#contact" },
];

const SOCIALS = [
  { icon: Instagram, href: INSTAGRAM_URL, label: "Instagram" },
  { icon: Facebook, href: FACEBOOK_URL, label: "Facebook" },
  { icon: Youtube, href: YOUTUBE_URL, label: "YouTube" },
  { icon: MessageCircle, href: whatsAppLink(), label: "WhatsApp" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-plum-dark text-white/70">
      <div className="container-max section-padding grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div>
          <p className="font-display text-2xl text-lavender-200">Visista</p>
          <p className="text-[11px] tracking-[0.35em] text-gold-light">
            BY NEELU
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
            Crafted with elegance, designed for you. Premium fabrics,
            exclusive designs, perfectly stitched.
          </p>
        </div>

        <FooterColumn title="Quick Links" links={QUICK_LINKS} />
        <FooterColumn title="Collections" links={COLLECTION_LINKS} />

        <div>
          <FooterColumn title="Customer Care" links={CUSTOMER_CARE_LINKS} noMargin />
          <p className="mt-6 mb-3 text-sm font-medium text-white/85">
            Follow Us
          </p>
          <div className="flex gap-3">
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-plum-dark"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-max section-padding flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/45 sm:flex-row">
          <p>© {year} Visista by Neelu. All Rights Reserved.</p>
          <p className="italic text-white/35">Crafted with elegance.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
  noMargin,
}: {
  title: string;
  links: { label: string; href: string }[];
  noMargin?: boolean;
}) {
  return (
    <div className={noMargin ? "" : undefined}>
      <p className="mb-4 text-sm font-medium text-white/85">{title}</p>
      <ul className="flex flex-col gap-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              href={l.href}
              className="text-sm text-white/55 transition-colors duration-200 hover:text-gold-light"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
