import { ShieldCheck, BadgeDollarSign, Compass, Diamond } from "lucide-react";
import { Reveal } from "./Reveal";

const items = [
  { icon: ShieldCheck, title: "Verified Listings", desc: "Every property is personally vetted by our acquisition team — no shortcuts, no surprises." },
  { icon: BadgeDollarSign, title: "Transparent Pricing", desc: "Honest valuations, full disclosure, and no hidden brokerage. The price you see is the price you pay." },
  { icon: Compass, title: "Expert Guidance", desc: "Two decades of advising principals, family offices, and discerning private buyers worldwide." },
  { icon: Diamond, title: "Concierge Service", desc: "From private viewings to legal handover — a single point of contact, available 24/7." },
];

export function WhyChooseUs() {
  return (
    <section className="bg-sand py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-3 sm:mb-4 text-[0.6rem] sm:text-[0.7rem]">
            <span className="gold-divider mr-3 sm:mr-4 align-middle" />
            Why Maison d'Or
            <span className="gold-divider ml-3 sm:ml-4 align-middle" />
          </p>
          <h2 className="font-serif text-3xl leading-[1.05] sm:text-4xl md:text-5xl lg:text-6xl">
            A standard you can <em className="italic text-gold">trust</em>.
          </h2>
        </Reveal>

        <div className="mt-16 sm:mt-24 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <Reveal
              key={it.title}
              delay={i * 120}
              className="touch-card group bg-sand p-6 sm:p-10 transition-all duration-700 hover:bg-ivory hover:shadow-card"
            >
              <div className="touch-icon mb-6 sm:mb-8 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-gold/40 transition-all duration-500 group-hover:scale-110 group-hover:bg-gold group-hover:border-gold group-hover:shadow-glow-gold">
                <it.icon className="h-5 w-5 sm:h-6 sm:w-6 text-gold transition-colors duration-500 group-hover:text-foreground" strokeWidth={1.2} />
              </div>
              <h3 className="font-serif text-xl sm:text-2xl text-foreground">{it.title}</h3>
              <div className="mt-2 sm:mt-3 h-px w-10 bg-gold/60 transition-all duration-500 group-hover:w-16" />
              <p className="mt-3 sm:mt-4 text-sm leading-relaxed text-muted-foreground">{it.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
