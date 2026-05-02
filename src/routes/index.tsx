import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { TrustStrip } from "@/components/site/TrustStrip";
import { Properties } from "@/components/site/Properties";
import { Lifestyle } from "@/components/site/Lifestyle";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { Featured } from "@/components/site/Featured";
import { Amenities } from "@/components/site/Amenities";
import { Testimonials } from "@/components/site/Testimonials";
import { Location } from "@/components/site/Location";
import { CtaBanner } from "@/components/site/CtaBanner";
import { Contact } from "@/components/site/Contact";
import { FinalCta } from "@/components/site/FinalCta";
import { Footer } from "@/components/site/Footer";
import { SectionSeparator } from "@/components/site/SectionSeparator";
import { StickyWhatsApp } from "@/components/site/StickyWhatsApp";
import heroVilla from "@/assets/hero-villa.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Maison d'Or — Ultra Luxury Real Estate" },
      {
        name: "description",
        content:
          "A private collection of the world's most exceptional residences. Curated luxury homes in Dubai, California, and Mumbai.",
      },
      { property: "og:title", content: "Maison d'Or — Ultra Luxury Real Estate" },
      {
        property: "og:description",
        content: "Discover hand-curated luxury homes from a brokerage trusted by 100+ buyers worldwide.",
      },
      { property: "og:image", content: heroVilla },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: heroVilla },
    ],
  }),
});

function Index() {
  return (
    <main className="min-h-screen bg-ivory">
      <Navbar />
      <Hero />
      <TrustStrip />
      <Properties />
      <SectionSeparator />
      <Lifestyle />
      <SectionSeparator />
      <WhyChooseUs />
      <Featured />
      <SectionSeparator />
      <Amenities />
      <Testimonials />
      <SectionSeparator />
      <Location />
      <CtaBanner />
      <Contact />
      <FinalCta />
      <Footer />
      <StickyWhatsApp />
    </main>
  );
}
