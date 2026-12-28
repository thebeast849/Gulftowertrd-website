import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ClipboardList, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "../utils/cn";
import GttLogo from "./GttLogo";

const NAV = [
  { id: "home", label: "Home" },
  { id: "categories", label: "Products" },
  { id: "about", label: "About Us" },
  { id: "contact", label: "Contact" },
];

export default function Header({
  quoteCount,
  onQuote,
}: {
  quoteCount: number;
  onQuote: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["home", "categories", "products", "about", "contact"];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const id = e.target.id === "products" ? "categories" : e.target.id;
            setActive(id);
          }
        });
      },
      { rootMargin: "-38% 0px -55% 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const go = (id: string) => {
    const wasOpen = open;
    setOpen(false);
    /* let the mobile menu finish collapsing before gliding, so the
       exit animation can't swallow the smooth scroll */
    window.setTimeout(
      () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }),
      wasOpen ? 320 : 0
    );
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* scroll progress */}
      <motion.div
        className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left bg-gradient-to-r from-rust via-amber to-amber-light"
        style={{ scaleX: progress }}
      />
      <div
        className={cn(
          "border-b transition-all duration-300",
          scrolled
            ? "border-amber/25 bg-ink/92 shadow-[0_8px_32px_rgba(7,22,38,0.45)] backdrop-blur-md"
            : "border-white/8 bg-ink/60 backdrop-blur-sm"
        )}
      >
        <div className="container-x flex h-[68px] items-center justify-between gap-4">
          <button onClick={() => go("home")} className="group flex cursor-pointer items-center gap-3" aria-label="Gulf Tower Trading Co. — home">
            <GttLogo className="h-12 w-12 drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]" duration={18} />
            <span className="text-left leading-none">
              <span className="block font-display text-[17px] font-black tracking-tight text-cream uppercase">
                Gulf Tower
              </span>
              <span className="mt-1 block font-mono text-[9px] font-semibold tracking-[0.32em] text-amber uppercase">
                Trading Co. LLC
              </span>
            </span>
          </button>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => go(n.id)}
                className={cn(
                  "relative cursor-pointer rounded-md px-4 py-2 font-display text-[13px] font-bold tracking-wide uppercase transition-colors",
                  active === n.id ? "text-amber" : "text-cream/75 hover:text-cream"
                )}
              >
                {n.label}
                <span
                  className={cn(
                    "absolute inset-x-4 -bottom-px h-0.5 rounded-full bg-amber transition-transform duration-300",
                    active === n.id ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={onQuote}
              className="btn relative bg-amber px-4 py-2.5 text-ink shadow-[0_4px_16px_rgba(255,183,3,0.35)] hover:bg-amber-light hover:shadow-[0_6px_22px_rgba(255,183,3,0.5)] active:scale-95"
            >
              <ClipboardList className="h-4 w-4" />
              <span className="hidden sm:inline">Get Quotation</span>
              <span className="sm:hidden">Quote</span>
              <AnimatePresence>
                {quoteCount > 0 && (
                  <motion.span
                    key={quoteCount}
                    initial={{ scale: 0.4 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 18 }}
                    className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-rust px-1 font-mono text-[10px] font-bold text-white ring-2 ring-ink"
                  >
                    {quoteCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              className="btn h-10 w-10 border border-white/15 text-cream hover:border-amber/50 md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-hidden border-t border-white/10 bg-abyss/95 backdrop-blur-md md:hidden"
              aria-label="Mobile"
            >
              <div className="container-x flex flex-col py-3">
                {NAV.map((n) => (
                  <button
                    key={n.id}
                    onClick={() => go(n.id)}
                    className={cn(
                      "cursor-pointer border-l-2 px-4 py-3 text-left font-display text-sm font-bold tracking-wide uppercase transition-colors",
                      active === n.id
                        ? "border-amber bg-amber/8 text-amber"
                        : "border-transparent text-cream/75 hover:text-cream"
                    )}
                  >
                    {n.label}
                  </button>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
