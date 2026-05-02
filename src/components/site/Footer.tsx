export function Footer() {
  return (
    <footer className="bg-foreground py-14 sm:py-20 text-ivory/80">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="grid gap-10 sm:gap-12 border-b border-ivory/10 pb-12 sm:pb-16 grid-cols-2 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <p className="font-serif text-xl sm:text-2xl text-ivory">
              Maison <span className="text-gold italic">d'Or</span>
            </p>
            <p className="mt-3 sm:mt-4 max-w-xs text-sm leading-relaxed text-ivory/60">
              A private brokerage representing the world's most exceptional residences since 2004.
            </p>
          </div>
          <Col title="Explore" links={["Properties", "Featured", "Amenities", "Location"]} />
          <Col title="Company" links={["About", "Advisors", "Press", "Careers"]} />
          <Col title="Legal" links={["Privacy", "Terms", "Cookies", "Compliance"]} />
        </div>
        <div className="flex flex-col items-start justify-between gap-3 sm:gap-4 pt-10 sm:pt-12 md:flex-row md:items-center">
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-ivory/50">© 2025 Maison d'Or — All rights reserved</p>
          <p className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-ivory/50">By Appointment Only</p>
        </div>
      </div>
    </footer>
  );
}

function Col({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] text-gold">{title}</p>
      <ul className="mt-4 sm:mt-5 space-y-2 sm:space-y-3">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="text-sm text-ivory/70 transition-colors duration-300 hover:text-gold">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
