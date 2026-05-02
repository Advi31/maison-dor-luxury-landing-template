import { useState } from "react";
import { z } from "zod";
import { whatsappUrl, leadMessage } from "@/lib/whatsapp";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone")
    .max(20)
    .regex(/^[+\d\s()-]+$/, "Invalid phone"),
});

export function HeroLeadForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse({ name, phone });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }
    setError(null);
    const url = whatsappUrl(leadMessage(parsed.data.name, parsed.data.phone));
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={onSubmit}
      className="relative w-full lg:max-w-sm rounded-sm border border-ivory/25 glass-dark p-5 sm:p-7 text-ivory shadow-luxe animate-fade-up-hero"
      style={{ animationDelay: "1.1s" }}
    >
      <span className="absolute -top-px left-6 right-6 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      <p className="eyebrow text-gold-soft text-[0.6rem] sm:text-[0.65rem]">
        <span className="gold-divider mr-3 align-middle w-6" />
        Private Access Only
      </p>
      <h3 className="mt-3 font-serif text-2xl sm:text-[1.7rem] leading-tight text-ivory">
        Unlock <em className="italic text-gold-soft">Exclusive</em> Pricing
      </h3>
      <p className="mt-2 text-[11px] sm:text-xs leading-relaxed text-ivory/70">
        Enter details to unlock pricing &amp; instant availability.
      </p>

      <div className="mt-5 space-y-4">
        <div>
          <label className="text-[9px] uppercase tracking-[0.28em] text-ivory/70">Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            maxLength={80}
            className="mt-2 w-full border-0 border-b border-ivory/30 bg-transparent pb-2 font-serif text-base text-ivory placeholder:text-ivory/40 placeholder:font-sans placeholder:text-sm focus:border-gold focus:outline-none transition-colors"
          />
        </div>
        <div>
          <label className="text-[9px] uppercase tracking-[0.28em] text-ivory/70">Phone Number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (000) 000-0000"
            maxLength={20}
            className="mt-2 w-full border-0 border-b border-ivory/30 bg-transparent pb-2 font-serif text-base text-ivory placeholder:text-ivory/40 placeholder:font-sans placeholder:text-sm focus:border-gold focus:outline-none transition-colors"
          />
        </div>
      </div>

      {error && (
        <p className="mt-3 text-[11px] text-destructive-foreground bg-destructive/80 px-3 py-1.5 rounded-sm">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="btn-luxe btn-luxe-gold btn-luxe-glow touch-submit group mt-5 w-full"
      >
        <WhatsAppIcon className="h-4 w-4" />
        Unlock Price Now
        <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
      </button>

      <p className="mt-3 text-center text-[11px] italic text-gold-soft/90">
        You'll receive details instantly on WhatsApp
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[10px] uppercase tracking-[0.18em] text-ivory/75">
        <span className="inline-flex items-center gap-1.5"><span className="text-gold">✔</span> Free site visit</span>
        <span className="inline-flex items-center gap-1.5"><span className="text-gold">✔</span> Instant details</span>
        <span className="inline-flex items-center gap-1.5"><span className="text-gold">✔</span> No obligation</span>
      </div>
    </form>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.04 21.785h-.003a9.87 9.87 0 0 1-5.031-1.378l-.36-.214-3.74.98.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.892 6.994c-.003 5.45-4.437 9.886-9.887 9.886zm8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.49-8.413z" />
    </svg>
  );
}
