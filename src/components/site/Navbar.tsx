import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Properties", href: "#properties" },
  { label: "Lifestyle", href: "#lifestyle" },
  { label: "Featured", href: "#featured" },
  { label: "Amenities", href: "#amenities" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
          scrolled
            ? "bg-ivory/80 backdrop-blur-xl border-b border-border/40 py-2.5 shadow-soft"
            : "bg-transparent py-4 md:py-5"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-10">
          <a href="#top" className={`flex items-baseline gap-2 transition-colors duration-500 ${scrolled ? "text-foreground" : "text-ivory"}`}>
            <span className="font-serif text-xl sm:text-2xl tracking-wide">Maison</span>
            <span className="text-gold font-serif text-xl sm:text-2xl italic">d'Or</span>
          </a>
          <ul className={`hidden md:flex items-center gap-8 lg:gap-10 text-[0.8rem] tracking-[0.08em] ${scrolled ? "text-foreground/80" : "text-ivory/90"}`}>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="relative hover:text-gold transition-colors duration-300 after:absolute after:bottom-[-4px] after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-500 hover:after:w-full">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className={`hidden md:inline-flex items-center text-[0.65rem] uppercase tracking-[0.25em] rounded-full px-6 py-2.5 transition-all duration-500 ${
              scrolled
                ? "border border-foreground/80 text-foreground hover:bg-foreground hover:text-ivory hover:shadow-soft"
                : "border border-ivory/60 text-ivory hover:bg-ivory hover:text-foreground hover:shadow-soft"
            }`}
          >
            Schedule a Call
          </a>

          <button
            onClick={() => setOpen(!open)}
            className={`md:hidden p-2 -mr-2 transition-colors ${scrolled ? "text-foreground" : "text-ivory"}`}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>
      </header>

      {/* Mobile slide-out menu */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-500 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="absolute inset-0 bg-foreground/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
        <div
          className={`absolute top-0 right-0 h-full w-[80%] max-w-sm bg-ivory shadow-luxe transition-transform duration-500 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full pt-20 pb-10 px-8">
            <ul className="space-y-6 flex-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="touch-nav-link font-serif text-2xl text-foreground hover:text-gold transition-colors duration-300"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="border-t border-border pt-8">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="btn-luxe btn-luxe-dark group w-full text-center"
              >
                Schedule a Call
                <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
