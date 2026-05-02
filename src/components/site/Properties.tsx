import p1 from "@/assets/property-1.jpg";
import p2 from "@/assets/property-2.jpg";
import p3 from "@/assets/property-3.jpg";
import p4 from "@/assets/property-4.jpg";
import p5 from "@/assets/property-5.jpg";
import { BedDouble, Maximize2, MapPin } from "lucide-react";
import { Reveal } from "./Reveal";
import { GoldDivider } from "./GoldDivider";
import { whatsappUrl } from "@/lib/whatsapp";

const properties = [
  { img: p1, name: "Skyline Penthouse", location: "Downtown · Dubai", price: "$4.8M", beds: "4 BHK", area: "5,200 sqft", badge: "Hot Property", units: "Only 2 units left" },
  { img: p2, name: "Villa Solera", location: "Beverly Hills · CA", price: "$12.5M", beds: "6 BHK", area: "8,400 sqft", badge: "Limited Availability", units: "Only 1 unit left" },
  { img: p3, name: "Glasshouse Estate", location: "Bandra West · Mumbai", price: "$6.2M", beds: "5 BHK", area: "6,100 sqft", badge: "Hot Property", units: "Only 3 units left" },
  { img: p4, name: "Ocean Pearl Villa", location: "Palm Jumeirah · Dubai", price: "$9.1M", beds: "5 BHK", area: "7,300 sqft", badge: "Limited Availability", units: "Only 2 units left" },
  { img: p5, name: "Hillcrest Residence", location: "Hollywood Hills · CA", price: "$7.4M", beds: "4 BHK", area: "5,800 sqft", badge: "Hot Property", units: "Only 2 units left" },
  { img: p1, name: "The Avenue Tower", location: "Worli · Mumbai", price: "$5.6M", beds: "4 BHK", area: "5,000 sqft", badge: "Limited Availability", units: "Only 4 units left" },
];

export function Properties() {
  return (
    <section id="properties" className="bg-ivory py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <Reveal className="mb-12 sm:mb-20 flex flex-col items-start gap-4 sm:gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-3 sm:mb-4 text-[0.6rem] sm:text-[0.7rem]">
              <span className="gold-divider mr-3 sm:mr-4 align-middle" />
              The Collection
            </p>
            <h2 className="font-serif text-3xl leading-[1.05] sm:text-4xl md:text-5xl lg:text-6xl">
              Properties of <em className="italic text-gold">distinction</em>.
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-muted-foreground leading-relaxed">
            Each residence is hand-selected for its architecture, location, and
            the rare lifestyle it offers.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:gap-8 lg:gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((p, i) => (
            <Reveal
              key={i}
              delay={(i % 3) * 120}
              as="article"
              className="group cursor-pointer"
            >
              <div className="property-card relative overflow-hidden rounded-sm shadow-card transition-all duration-700 ease-out group-hover:-translate-y-3 group-hover:shadow-luxe">
                <div className="overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    width={1024}
                    height={1024}
                    className="property-card-img h-[320px] sm:h-[400px] lg:h-[460px] w-full object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-110"
                  />
                </div>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-foreground/85 via-foreground/25 to-transparent" />

                <div className="absolute top-4 left-4 sm:top-5 sm:left-5 rounded-full border border-ivory/30 glass-dark px-4 py-1.5 sm:px-5 sm:py-2">
                  <p className="font-serif text-sm sm:text-base text-ivory drop-shadow-sm">
                    <span className="mr-1 text-[9px] uppercase tracking-[0.22em] text-gold-soft font-sans">From</span>
                    {p.price}
                  </p>
                </div>

                <div className="absolute top-4 right-4 sm:top-5 sm:right-5 rounded-full bg-gold/95 px-3 py-1 text-[8px] sm:text-[9px] font-medium uppercase tracking-[0.22em] text-foreground shadow-glow-gold">
                  {p.badge}
                </div>

                <div className="property-card-overlay absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4 rounded-sm border border-ivory/15 glass-dark px-4 py-3 sm:px-5 sm:py-4 text-ivory transition-all duration-700 group-hover:border-ivory/25 group-hover:bg-foreground/55">
                  <div className="flex items-center gap-2 text-[9px] sm:text-[10px] uppercase tracking-[0.28em] text-gold-soft">
                    <span className="h-px w-4 sm:w-5 bg-gold-soft" />
                    {p.location.split(" · ")[1] ?? p.location}
                  </div>
                  <h3 className="mt-1.5 sm:mt-2 font-serif text-xl sm:text-2xl leading-tight">{p.name}</h3>
                  <div className="mt-2 sm:mt-3 flex items-center gap-3 sm:gap-4 border-t border-ivory/15 pt-2 sm:pt-3 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-ivory/85">
                    <span className="inline-flex items-center gap-1.5 sm:gap-2"><BedDouble className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-gold-soft" strokeWidth={1.5} />{p.beds}</span>
                    <span className="h-1 w-1 rounded-full bg-gold-soft/60" />
                    <span className="inline-flex items-center gap-1.5 sm:gap-2"><Maximize2 className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-gold-soft" strokeWidth={1.5} />{p.area}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-end justify-between gap-4 pt-4 sm:pt-5">
                <div>
                  <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                    <MapPin className="mr-1 inline h-3 w-3 text-gold" strokeWidth={1.5} />
                    {p.location}
                  </p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.24em] text-gold/80">
                    {p.units}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-[9px] sm:text-[10px] uppercase tracking-[0.28em] text-gold transition-all duration-500 group-hover:gap-3">
                  View <span>→</span>
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3 opacity-100 lg:opacity-0 lg:-translate-y-1 lg:transition-all lg:duration-500 lg:group-hover:opacity-100 lg:group-hover:translate-y-0">
                <a
                  href={whatsappUrl(`Hello, I'd like to enquire about *${p.name}* (${p.location}). Please share the price details.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="touch-link inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-ivory transition-all duration-500 hover:bg-gold hover:text-foreground active:scale-95"
                >
                  Enquire Now
                </a>
                <a
                  href="#contact"
                  className="touch-link inline-flex items-center justify-center gap-2 rounded-full border border-foreground/30 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-foreground transition-all duration-500 hover:border-gold hover:text-gold active:scale-95"
                >
                  View Details
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 sm:mt-24">
          <GoldDivider />
        </Reveal>
      </div>
    </section>
  );
}
