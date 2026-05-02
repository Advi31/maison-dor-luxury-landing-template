import { Reveal } from "./Reveal";

const testimonials = [
  {
    quote:
      "Maison d'Or didn't just sell us a home — they curated a lifestyle. The level of discretion and attention is unmatched.",
    name: "Aarav & Priya Mehta",
    role: "Acquired The Aurelia Penthouse",
  },
  {
    quote:
      "I've worked with the world's top brokers. None come close to the taste, patience, and intelligence of this team.",
    name: "Charlotte Devereaux",
    role: "Founder, Devereaux Capital",
  },
  {
    quote:
      "From first viewing to final signature, every interaction felt private, considered, and entirely on our terms.",
    name: "Khalid Al-Mansoori",
    role: "Family Office Principal",
  },
];

export function Testimonials() {
  return (
    <section className="bg-sand py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <Reveal className="mb-12 sm:mb-20 max-w-2xl">
          <p className="eyebrow mb-3 sm:mb-4 text-[0.6rem] sm:text-[0.7rem]">
            <span className="gold-divider mr-3 sm:mr-4 align-middle" />
            Client Experience
          </p>
          <h2 className="font-serif text-3xl leading-[1.05] sm:text-4xl md:text-5xl lg:text-6xl">
            Words from the <em className="italic text-gold">few</em>.
          </h2>
        </Reveal>

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal
              key={i}
              delay={i * 150}
              as="article"
              className="touch-card group flex flex-col justify-between rounded-sm bg-ivory p-6 sm:p-10 shadow-card transition-all duration-700 hover:-translate-y-3 hover:shadow-luxe"
            >
              <span className="font-serif text-5xl sm:text-7xl leading-none text-gold/80 transition-colors duration-500 group-hover:text-gold">"</span>
              <blockquote className="mt-1 sm:mt-2 font-serif text-lg sm:text-xl leading-relaxed text-foreground">
                {t.quote}
              </blockquote>
              <figcaption className="mt-8 sm:mt-10 border-t border-border pt-5 sm:pt-6">
                <p className="font-serif text-base sm:text-lg text-foreground">{t.name}</p>
                <div className="mt-2 flex items-center gap-3">
                  <span className="h-px w-6 bg-gold" />
                  <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{t.role}</p>
                </div>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
