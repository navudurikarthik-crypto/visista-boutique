import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhyChoose from "@/components/WhyChoose";
import FeaturedCollections from "@/components/FeaturedCollections";
import NewArrivalsSection from "@/components/NewArrivalsSection";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import InstagramGallery from "@/components/InstagramGallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

// NewArrivalsSection runs a live Prisma query. Prisma calls aren't
// fetch()-based, so Next.js's automatic static/dynamic detection won't catch
// this on its own — without this export, the homepage would be frozen at
// build time and silently stop reflecting new/edited/out-of-stock products.
export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <WhyChoose />
      <FeaturedCollections />
      <NewArrivalsSection />

      <section
        id="about"
        className="scroll-mt-20 bg-lavender-50 py-16 sm:py-20 lg:py-24"
      >
        <div className="container-max section-padding grid grid-cols-1 items-start gap-14 lg:grid-cols-2 lg:gap-16">
          <About />
          <Testimonials />
        </div>
      </section>

      <InstagramGallery />
      <Contact />
      <Footer />
    </main>
  );
}
