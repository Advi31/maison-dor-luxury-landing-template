import locationMap from "@/assets/location-map.jpg";
import { MapPin } from "lucide-react";
import { Reveal } from "./Reveal";

const benefits = [
  { km: "2 min", label: "Private Beach Access" },
  { km: "8 min", label: "International Schools" },
  { km: "12 min", label: "Fine Dining District" },
  { km: "15 min", label: "Yacht Marina" },
  { km: "20 min", label: "International Airport" },
  { km: "5 min", label: "Luxury Retail Avenue" },
];

export function Location() {
  return (
    <section id="location" className="bg-ivory py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="grid gap-10 sm:gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow mb-3 sm:mb-4 text-[0.6rem] sm:text-[0.7rem]">
              <span className="gold-divider mr-3 sm:mr-4 align-middle" />
              The Location
            </p>
            <h2 className="font-serif text-3xl leading-[1.02] sm:text-4xl md:text-5xl lg:text-6xl">
              An address that <em className="italic text-gold">defines</em> you.
            </h2>
            <p className="mt-4 sm:mt-6 text-sm sm:text-base text-muted-foreground leading-[1.7]">
              Set within a private coastal enclave, moments from the city's most
              celebrated restaurants, schools, and waterfront.
            </p>

            <ul className="mt-8 sm:mt-10 divide-y divide-border border-y border-border">
              {benefits.map((b) => (
                <li key={b.label} className="group flex items-center justify-between py-3 sm:py-4 transition-colors duration-300 hover:text-gold">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-gold transition-transform duration-300 group-hover:scale-125" strokeWidth={1.4} />
                    <span className="text-sm sm:text-base text-foreground transition-colors group-hover:text-gold">{b.label}</span>
                  </div>
                  <span className="font-serif text-base sm:text-lg text-muted-foreground transition-colors group-hover:text-gold">{b.km}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={200} className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-sm shadow-luxe">
              <img
                src={locationMap}
                alt="Aerial view of luxury coastal neighborhood"
                loading="lazy"
                width={1600}
                height={1000}
                className="h-[300px] sm:h-[400px] w-full object-cover lg:h-[640px]"
              />
              <div className="absolute inset-0 bg-foreground/15" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <span className="relative flex h-4 w-4">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
                  <span className="relative inline-flex h-4 w-4 rounded-full bg-gold ring-4 ring-ivory" />
                </span>
              </div>
              <span className="absolute top-0 left-0 h-8 w-8 sm:h-12 sm:w-12 border-l-2 border-t-2 border-gold" />
              <span className="absolute bottom-0 right-0 h-8 w-8 sm:h-12 sm:w-12 border-r-2 border-b-2 border-gold" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
