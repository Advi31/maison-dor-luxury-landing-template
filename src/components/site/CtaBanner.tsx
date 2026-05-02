import { useState } from "react";
import { Phone } from "lucide-react";
import { z } from "zod";
import { Reveal } from "./Reveal";
import { whatsappUrl, leadMessage, PHONE_NUMBER, PHONE_TEL } from "@/lib/whatsapp";
import poolVideo from "@/assets/cta-pool.mp4.asset.json";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  phone: z.string().trim().min(7, "Enter a valid phone").max(20).regex(/^[+\d\s()-]+$/, "Invalid phone"),
});

export function CtaBanner() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse({ name, phone });
    if (!parsed.success) return setError(parsed.error.issues[0]?.message ?? "Invalid input");
    setError(null);
    window.open(
      whatsappUrl(leadMessage(parsed.data.name, parsed.data.phone) + "\n\nI'd like to book a private viewing."),
      "_blank",
      "noopener,noreferrer",
    );
  }

  const waHref = whatsappUrl("Hello Maison d'Or, I'd like to book a private viewing.");

  return (
    <section className="relative isolate overflow-hidden bg-foreground py-20 sm:py-28 text-ivory lg:py-36">
      <video
        src={poolVideo.url}
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        aria-hidden
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-50"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-foreground/80 via-foreground/70 to-foreground/95" />
      <div className="absolute -top-32 -right-32 -z-10 h-96 w-96 rounded-full bg-gold/15 blur-[120px]" />
      <div className="absolute -bottom-32 -left-32 -z-10 h-96 w-96 rounded-full bg-gold/10 blur-[120px]" />

      <Reveal className="relative mx-auto max-w-5xl px-5 sm:px-6 text-center lg:px-10">
        <p className="eyebrow mb-4 sm:mb-6 text-gold-soft text-[0.6rem] sm:text-[0.7rem]">
          <span className="gold-divider mr-3 sm:mr-4 align-middle" />
          Begin Your Story
          <span className="gold-divider ml-3 sm:ml-4 align-middle" />
        </p>
        <h2 className="font-serif text-3xl leading-[1.02] text-ivory sm:text-4xl md:text-5xl lg:text-7xl">
          Book your <em className="italic text-gold-soft">private viewing</em> today.
        </h2>
        <p className="mx-auto mt-5 sm:mt-8 max-w-xl text-sm sm:text-base text-ivory/75 leading-[1.7] sm:leading-[1.8]">
          Speak with a senior advisor, walk the rooms, feel the light. By appointment only.
        </p>
        <p className="mx-auto mt-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-gold-soft">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-soft/70 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
          </span>
          Only limited private viewings available this week
        </p>

        {/* Quick form */}
        <form
          onSubmit={onSubmit}
          className="mx-auto mt-10 sm:mt-12 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-[1fr_1fr_auto] sm:gap-3 rounded-sm sm:rounded-full border border-ivory/15 glass-dark p-4 sm:p-2 sm:pl-6 text-left"
        >
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            maxLength={80}
            className="bg-transparent px-3 py-2 sm:py-3 font-serif text-base text-ivory placeholder:font-sans placeholder:text-sm placeholder:text-ivory/50 focus:outline-none"
          />
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone number"
            maxLength={20}
            className="bg-transparent px-3 py-2 sm:py-3 font-serif text-base text-ivory placeholder:font-sans placeholder:text-sm placeholder:text-ivory/50 focus:outline-none border-t border-ivory/15 sm:border-t-0 sm:border-l sm:border-ivory/15"
          />
          <button type="submit" className="btn-luxe btn-luxe-gold touch-submit group">
            Book Visit
            <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </button>
        </form>
        {error && <p className="mt-3 text-[12px] text-gold-soft">{error}</p>}

        {/* WhatsApp + Call */}
        <div className="mt-8 flex flex-col items-stretch sm:items-center justify-center gap-3 sm:flex-row sm:gap-5">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="touch-link inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 sm:py-3 text-[10px] font-medium uppercase tracking-[0.24em] text-ivory transition-all duration-500 hover:scale-105 hover:shadow-[0_0_30px_-5px_rgba(37,211,102,0.5)] active:scale-95"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden>
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.04 21.785a9.87 9.87 0 0 1-5.034-1.378l-.36-.214-3.74.98.998-3.648-.235-.374a9.86 9.86 0 1 1 8.371 4.634z" />
            </svg>
            Chat on WhatsApp
          </a>
          <a
            href={`tel:${PHONE_TEL}`}
            className="touch-link inline-flex items-center justify-center gap-2 rounded-full border border-ivory/30 px-6 py-3.5 sm:py-3 text-[10px] font-medium uppercase tracking-[0.24em] text-ivory transition-all duration-500 hover:border-gold hover:text-gold active:scale-95"
          >
            <Phone className="h-4 w-4" strokeWidth={1.5} />
            Call {PHONE_NUMBER}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
