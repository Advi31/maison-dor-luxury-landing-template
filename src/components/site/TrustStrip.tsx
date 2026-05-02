import { Reveal } from "./Reveal";

const stats = [
  { value: "500+", label: "Families Living Their Dream" },
  { value: "10+", label: "Years of Trusted Excellence" },
  { value: "50+", label: "Curated Luxury Residences" },
  { value: "2019", label: "Trusted Since" },
];

export function TrustStrip() {
  return (
    <section className="relative bg-ivory">
      <p className="mx-auto max-w-3xl px-5 pt-10 pb-2 text-center font-serif text-base italic text-muted-foreground sm:text-lg">
        Experience a lifestyle designed for modern luxury living
      </p>
      <div className="section-separator mx-auto max-w-7xl" />
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="grid grid-cols-2 gap-px border-b border-border bg-border md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 100}
              className="bg-ivory px-4 py-10 sm:px-6 sm:py-14 text-center transition-colors duration-500 hover:bg-sand"
            >
              <p className="font-serif text-3xl sm:text-4xl text-foreground lg:text-6xl">
                {s.value}
              </p>
              <div className="mx-auto mt-3 h-px w-8 bg-gold" />
              <p className="mt-3 text-[9px] sm:text-[10px] uppercase tracking-[0.22em] sm:tracking-[0.28em] text-muted-foreground">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
      <p className="mx-auto max-w-3xl px-5 pt-6 pb-2 text-center text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
        <span className="mr-3 inline-block h-px w-6 align-middle bg-gold/60" />
        Trusted by homeowners &amp; modern investors
        <span className="ml-3 inline-block h-px w-6 align-middle bg-gold/60" />
      </p>
      <div className="section-separator mx-auto max-w-7xl" />
    </section>
  );
}
