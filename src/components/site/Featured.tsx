import featured from "@/assets/featured-property.jpg";
import { Reveal } from "./Reveal";

export function Featured() {
  return (
    <section id="featured" className="bg-ivory py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="grid gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-sm shadow-luxe group">
              <img
                src={featured}
                alt="The Aurelia Penthouse interior"
                loading="lazy"
                width={1920}
                height={1080}
                className="touch-cinematic-img h-[300px] sm:h-[420px] w-full object-cover transition-transform duration-[2000ms] group-hover:scale-105 lg:h-[680px]"
              />
              <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-foreground/70 to-transparent" />
              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 text-ivory">
                <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.28em] text-gold-soft">Property of the Month</p>
              </div>
              <span className="absolute top-0 left-0 h-8 w-8 sm:h-12 sm:w-12 border-l-2 border-t-2 border-gold" />
              <span className="absolute bottom-0 right-0 h-8 w-8 sm:h-12 sm:w-12 border-r-2 border-b-2 border-gold" />
            </div>
          </Reveal>

          <Reveal delay={200} className="lg:col-span-5 lg:pt-12">
            <p className="eyebrow mb-3 sm:mb-4 text-[0.6rem] sm:text-[0.7rem]">
              <span className="gold-divider mr-3 sm:mr-4 align-middle" />
              Featured Residence
            </p>
            <h2 className="font-serif text-3xl leading-[1.02] sm:text-4xl md:text-5xl lg:text-6xl">
              The Aurelia <em className="italic text-gold">Penthouse</em>.
            </h2>
            <p className="mt-4 sm:mt-6 text-base sm:text-lg leading-[1.7] text-muted-foreground">
              Perched 62 floors above the city, The Aurelia is a singular
              expression of restraint and grandeur. Italian marble, panoramic
              skyline views, and a private rooftop terrace.
            </p>

            <dl className="mt-8 sm:mt-10 grid grid-cols-2 gap-y-6 sm:gap-y-8 border-t border-border pt-8 sm:pt-10">
              {[
                ["Price", "$14.2M"],
                ["Bedrooms", "5 BHK"],
                ["Living Area", "9,800 sqft"],
                ["Terrace", "2,400 sqft"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[9px] sm:text-[10px] uppercase tracking-[0.28em] text-muted-foreground">{k}</dt>
                  <dd className="mt-1.5 sm:mt-2 font-serif text-xl sm:text-2xl text-foreground">{v}</dd>
                </div>
              ))}
            </dl>

            <a href="#contact" className="btn-luxe btn-luxe-dark group mt-8 sm:mt-12 w-full sm:w-auto text-center">
              Request Private Tour
              <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
