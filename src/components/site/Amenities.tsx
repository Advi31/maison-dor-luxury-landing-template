import { Waves, Dumbbell, Car, ShieldCheck, Trees, Wine, Sparkles, Wifi } from "lucide-react";
import { Reveal } from "./Reveal";
import interiorVideo from "@/assets/amenities-interior.mp4.asset.json";

const amenities = [
  { icon: Waves, label: "Infinity Pool" },
  { icon: Dumbbell, label: "Private Gym" },
  { icon: Car, label: "Valet Parking" },
  { icon: ShieldCheck, label: "24/7 Security" },
  { icon: Trees, label: "Landscaped Gardens" },
  { icon: Wine, label: "Cellar & Lounge" },
  { icon: Sparkles, label: "Spa & Sauna" },
  { icon: Wifi, label: "Smart Home" },
];

export function Amenities() {
  return (
    <section id="amenities" className="relative isolate overflow-hidden bg-foreground py-20 sm:py-28 text-ivory lg:py-36">
      {/* Cinematic background video */}
      <video
        src={interiorVideo.url}
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        aria-hidden
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-foreground/85 via-foreground/70 to-foreground/95" />
      <div className="pointer-events-none absolute -top-32 -right-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-gold/15 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow mb-3 sm:mb-4 text-gold-soft text-[0.6rem] sm:text-[0.7rem]">
            <span className="gold-divider mr-3 sm:mr-4 align-middle" />
            World-Class Amenities
            <span className="gold-divider ml-3 sm:ml-4 align-middle" />
          </p>
          <h2 className="font-serif text-3xl leading-[1.05] text-ivory sm:text-4xl md:text-5xl lg:text-6xl">
            Every detail, <em className="italic text-gold-soft">considered</em>.
          </h2>
        </Reveal>

        <div className="mt-16 sm:mt-24 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {amenities.map((a, i) => (
            <Reveal
              key={a.label}
              delay={(i % 4) * 100}
              className="group flex flex-col items-center justify-center rounded-sm border border-ivory/10 bg-ivory/5 p-6 backdrop-blur-md transition-all duration-500 hover:border-gold/40 hover:bg-ivory/10 hover:shadow-[0_0_40px_-10px_rgba(212,175,55,0.35)] sm:p-10"
            >
              <a.icon className="h-7 w-7 sm:h-9 sm:w-9 text-gold transition-all duration-500 group-hover:-translate-y-1 group-hover:scale-110" strokeWidth={1.1} />
              <p className="mt-3 sm:mt-5 text-center font-serif text-base sm:text-lg text-ivory">{a.label}</p>
              <span className="mt-2 sm:mt-3 h-px w-0 bg-gold transition-all duration-500 group-hover:w-8" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
