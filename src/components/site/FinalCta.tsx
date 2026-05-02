import { Reveal } from "./Reveal";
import { whatsappUrl } from "@/lib/whatsapp";

export function FinalCta() {
  const waHref = whatsappUrl(
    "Hello Maison d'Or, I'd like to know more about your luxury residences.",
  );
  return (
    <section className="relative isolate overflow-hidden bg-foreground py-20 sm:py-28 text-ivory lg:py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#0b0a08] via-[#15110c] to-[#0b0a08]" />
      <div className="absolute -top-32 -right-32 -z-10 h-96 w-96 rounded-full bg-gold/15 blur-[120px]" />
      <div className="absolute -bottom-32 -left-32 -z-10 h-96 w-96 rounded-full bg-gold/10 blur-[120px]" />

      <Reveal className="relative mx-auto max-w-4xl px-5 sm:px-6 text-center lg:px-10">
        <p className="eyebrow mb-5 text-gold-soft text-[0.65rem]">
          <span className="gold-divider mr-3 align-middle" />
          Final Invitation
          <span className="gold-divider ml-3 align-middle" />
        </p>
        <h2 className="font-serif text-3xl leading-[1.05] text-ivory sm:text-5xl lg:text-6xl">
          Ready to Experience <em className="italic text-gold-soft">Luxury Living?</em>
        </h2>
        <p className="mx-auto mt-5 sm:mt-7 max-w-xl text-sm sm:text-base text-ivory/75 leading-[1.7] sm:leading-[1.8]">
          Schedule your private visit or get instant pricing now.
        </p>

        <div className="mt-9 flex flex-col items-stretch sm:items-center justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
          <a href="#contact" className="btn-luxe btn-luxe-gold btn-luxe-glow group text-center">
            Unlock Pricing
            <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </a>
          <a href="#contact" className="btn-luxe btn-luxe-outline text-center">
            Book Free Visit
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="touch-link inline-flex items-center justify-center gap-2 rounded-full bg-[#0e7c4a] px-6 py-3.5 sm:py-3 text-[10px] font-medium uppercase tracking-[0.24em] text-ivory transition-all duration-500 hover:scale-105 hover:bg-[#0a6a3e] hover:shadow-[0_0_30px_-5px_rgba(14,124,74,0.55)] active:scale-95"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden>
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.04 21.785a9.87 9.87 0 0 1-5.034-1.378l-.36-.214-3.74.98.998-3.648-.235-.374a9.86 9.86 0 1 1 8.371 4.634z" />
            </svg>
            WhatsApp Now
          </a>
        </div>

        <p className="mt-6 text-[10px] uppercase tracking-[0.28em] text-ivory/55">
          Private viewings · By appointment only
        </p>
      </Reveal>
    </section>
  );
}
