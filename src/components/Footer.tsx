import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { CONTACT } from "../data/catalog";
import GttLogo from "./GttLogo";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "categories", label: "Products" },
  { id: "about", label: "About Us" },
  { id: "contact", label: "Contact" },
];

const DEPTS: Array<[string, string]> = [
  ["bearings", "Bearings"],
  ["drills", "Drill Machines"],
  ["impact", "Impact Wrenches"],
  ["bolts", "Bolts and Nuts"],
  ["oils", "Oils & Lubricants"],
  ["sprockets", "Sprockets & Chains"],
];

export default function Footer({
  onNav,
  onSelect,
  onQuote,
}: {
  onNav: (id: string) => void;
  onSelect: (id: string) => void;
  onQuote: () => void;
}) {
  return (
    <footer className="border-t-4 border-amber bg-abyss text-cream">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3">
            <GttLogo className="h-16 w-16 drop-shadow-[0_6px_16px_rgba(0,0,0,0.55)]" duration={24} />
            <span className="leading-none">
              <span className="block font-display text-lg font-black tracking-tight uppercase">Gulf Tower</span>
              <span className="mt-1 block font-mono text-[9px] font-semibold tracking-[0.32em] text-amber uppercase">
                Trading Co. LLC
              </span>
            </span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-sky/60">
            Premium hardware solutions for construction, industrial, and commercial applications —
            serving Ras Al Khaimah and the wider UAE.
          </p>
          <p dir="rtl" className="mt-3 max-w-sm text-left text-base font-semibold text-sky/45" style={{ textAlign: "left" }}>
            {CONTACT.arabicName}
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href={`tel:${CONTACT.phones[0].replace(/\s/g, "")}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-cream/75 transition-all hover:border-amber hover:text-amber"
              aria-label="Call us"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href={`https://wa.me/${CONTACT.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-cream/75 transition-all hover:border-amber hover:text-amber"
              aria-label="WhatsApp"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-cream/75 transition-all hover:border-amber hover:text-amber"
              aria-label="Email us"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-mono text-[11px] font-semibold tracking-[0.28em] text-amber uppercase">Quick links</h4>
          <ul className="mt-5 space-y-2.5">
            {LINKS.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => onNav(l.id)}
                  className="group flex cursor-pointer items-center gap-1.5 text-sm text-sky/65 transition-colors hover:text-cream"
                >
                  <ArrowUpRight className="h-3.5 w-3.5 text-amber/0 transition-all group-hover:text-amber" />
                  {l.label}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={onQuote}
                className="group flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-amber transition-colors hover:text-amber-light"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
                Get Quotation
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-[11px] font-semibold tracking-[0.28em] text-amber uppercase">Departments</h4>
          <ul className="mt-5 space-y-2.5">
            {DEPTS.map(([id, label]) => (
              <li key={id}>
                <button
                  onClick={() => onSelect(id)}
                  className="group flex cursor-pointer items-center gap-1.5 text-sm text-sky/65 transition-colors hover:text-cream"
                >
                  <ArrowUpRight className="h-3.5 w-3.5 text-amber/0 transition-all group-hover:text-amber" />
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-[11px] font-semibold tracking-[0.28em] text-amber uppercase">Visit us</h4>
          <p className="mt-5 text-sm leading-relaxed text-sky/65">
            {CONTACT.addressLine1}
            <br />
            {CONTACT.addressLine2}
          </p>
          <p className="mt-3 text-sm text-sky/65">{CONTACT.phones[0]}</p>
          <p className="text-sm text-sky/65">{CONTACT.email}</p>
          <div className="mt-4 rounded-lg border border-white/10 bg-white/4 px-4 py-3 text-xs leading-relaxed text-sky/60">
            <span className="font-semibold text-cream/85">Sat–Thu</span> 8:00 am–1:00 pm · 4:00–8:30 pm
            <br />
            <span className="font-semibold text-cream/85">Friday</span> 8:00 am–12:00 pm
          </div>
        </div>
      </div>

      <div className="border-t border-white/8">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-center text-xs text-sky/40 sm:flex-row sm:text-left">
          <p>© 2026 Gulf Tower Trading Co. LLC — Al Hudeeba, Ras Al Khaimah, UAE</p>
          <p className="font-mono tracking-wider">Ras Al Khaimah, UAE</p>
        </div>
      </div>
    </footer>
  );
}
