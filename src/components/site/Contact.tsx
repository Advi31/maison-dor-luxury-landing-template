import { useState } from "react";
import { Reveal } from "./Reveal";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="bg-ivory py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-10">
        <div className="grid gap-10 sm:gap-16 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow mb-3 sm:mb-4 text-[0.6rem] sm:text-[0.7rem]">
              <span className="gold-divider mr-3 sm:mr-4 align-middle" />
              Get In Touch
            </p>
            <h2 className="font-serif text-3xl leading-[1.05] sm:text-4xl md:text-5xl lg:text-6xl">
              Let's find your <em className="italic text-gold">forever home</em>.
            </h2>
            <p className="mt-4 sm:mt-6 max-w-md text-sm sm:text-base text-muted-foreground leading-relaxed">
              Share a few details and a senior advisor will personally reply
              within one business day.
            </p>

            <dl className="mt-8 sm:mt-12 space-y-5 sm:space-y-6 border-t border-border pt-8 sm:pt-10">
              <div>
                <dt className="text-[9px] sm:text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Direct Line</dt>
                <dd className="mt-1.5 sm:mt-2 font-serif text-xl sm:text-2xl text-foreground">+1 (310) 555 — 0188</dd>
              </div>
              <div>
                <dt className="text-[9px] sm:text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Private Email</dt>
                <dd className="mt-1.5 sm:mt-2 font-serif text-xl sm:text-2xl text-foreground">private@maisondor.com</dd>
              </div>
              <div>
                <dt className="text-[9px] sm:text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Atelier</dt>
                <dd className="mt-1.5 sm:mt-2 font-serif text-xl sm:text-2xl text-foreground">Beverly Hills · Dubai · Mumbai</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={150}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="bg-sand p-6 sm:p-10 lg:p-14 rounded-sm shadow-soft"
            >
              {submitted ? (
                <div className="flex h-full min-h-[320px] sm:min-h-[400px] flex-col items-center justify-center text-center">
                  <div className="font-serif text-4xl sm:text-5xl text-gold">✓</div>
                  <h3 className="mt-4 sm:mt-6 font-serif text-2xl sm:text-3xl text-foreground">Thank you</h3>
                  <p className="mt-3 sm:mt-4 max-w-sm text-sm sm:text-base text-muted-foreground">
                    Your enquiry has been received. A senior advisor will reach
                    out within one business day.
                  </p>
                </div>
              ) : (
                <div className="space-y-6 sm:space-y-8">
                  <Field label="Full Name" name="name" type="text" placeholder="Your name" />
                  <Field label="Phone" name="phone" type="tel" placeholder="+1 (000) 000-0000" />
                  <Field label="Email" name="email" type="email" placeholder="you@example.com" />
                  <div>
                    <label className="text-[9px] sm:text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                      Inquiry
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell us about the home you're looking for..."
                      className="mt-2 sm:mt-3 w-full border-0 border-b border-foreground/30 bg-transparent pb-3 font-serif text-base sm:text-lg text-foreground placeholder:text-muted-foreground/60 placeholder:font-sans placeholder:text-sm sm:placeholder:text-base focus:border-gold focus:outline-none focus:ring-0 transition-colors"
                    />
                  </div>
                  <button type="submit" className="btn-luxe btn-luxe-dark group w-full">
                    Send Enquiry
                    <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                  </button>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type, placeholder }: { label: string; name: string; type: string; placeholder: string }) {
  return (
    <div>
      <label className="text-[9px] sm:text-[10px] uppercase tracking-[0.28em] text-muted-foreground">{label}</label>
      <input
        type={type}
        name={name}
        required
        placeholder={placeholder}
        className="mt-2 sm:mt-3 w-full border-0 border-b border-foreground/30 bg-transparent pb-3 font-serif text-base sm:text-lg text-foreground placeholder:text-muted-foreground/60 placeholder:font-sans placeholder:text-sm sm:placeholder:text-base focus:border-gold focus:outline-none focus:ring-0 transition-colors"
      />
    </div>
  );
}
