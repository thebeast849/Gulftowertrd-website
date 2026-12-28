import { BRANDS } from "../data/catalog";
import { Reveal } from "./ui";

/* Typographic tributes to the brands stocked in-store */
function BrandMark({ k }: { k: (typeof BRANDS)[number] }) {
  switch (k) {
    case "bosch":
      return (
        <span className="flex items-center gap-2">
          <svg viewBox="0 0 24 24" className="h-7 w-7">
            <circle cx="12" cy="12" r="10" fill="none" stroke="#d62828" strokeWidth="2" />
            <path d="M8 7v10M16 7v10M8 12h8" stroke="#d62828" strokeWidth="2" fill="none" />
          </svg>
          <span className="font-display text-2xl font-black tracking-tight text-[#d62828]">BOSCH</span>
        </span>
      );
    case "dewalt":
      return (
        <span className="border-y-[3px] border-black bg-[#febd17] px-3 py-0.5 font-display text-xl font-black tracking-tight text-black">
          DEWALT
        </span>
      );
    case "makita":
      return (
        <span className="bg-[#0d8a93] px-3 py-1 font-display text-xl font-black tracking-tight text-white italic">
          makita
        </span>
      );
    case "stanley":
      return (
        <span className="bg-[#ffd20a] px-3 py-1 font-display text-xl font-black tracking-wide text-black">
          STANLEY
        </span>
      );
    case "hikoki":
      return (
        <span className="font-display text-2xl font-black tracking-tight text-[#009944] italic">HiKOKI</span>
      );
    case "fag":
      return (
        <span className="flex items-center gap-2">
          <svg viewBox="0 0 26 26" className="h-7 w-7">
            <circle cx="13" cy="13" r="11" fill="none" stroke="#e30613" strokeWidth="3" />
            {Array.from({ length: 8 }).map((_, i) => {
              const a = (i / 8) * Math.PI * 2;
              return <circle key={i} cx={13 + Math.cos(a) * 7} cy={13 + Math.sin(a) * 7} r="2" fill="#e30613" />;
            })}
          </svg>
          <span className="font-display text-2xl font-black tracking-tight text-[#e30613]">FAG</span>
        </span>
      );
    case "kingtony":
      return (
        <span className="flex flex-col leading-none">
          <span className="font-display text-xl font-black tracking-tight text-[#1b4fa0] italic">
            KING TONY
          </span>
          <span className="mt-0.5 self-end rounded-sm bg-[#d62828] px-1 text-[7px] font-bold tracking-widest text-white uppercase">
            Enjoy your work
          </span>
        </span>
      );
    case "kiswel":
      return (
        <span className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ffd20a] font-display text-sm font-black text-black ring-2 ring-black">
            K
          </span>
          <span className="font-display text-2xl font-black tracking-tight text-black">KISWEL</span>
        </span>
      );
    case "tto":
      return (
        <span className="relative flex items-center justify-center px-6 py-1">
          <svg viewBox="0 0 100 44" className="absolute inset-0 h-full w-full">
            <polygon points="50,2 98,22 50,42 2,22" fill="none" stroke="#e30613" strokeWidth="2.5" />
          </svg>
          <span className="font-display text-lg font-black tracking-[0.2em] text-[#e30613]">TTO</span>
        </span>
      );
    case "victor":
      return (
        <span className="flex flex-col leading-none">
          <span className="font-display text-xl font-black tracking-tight text-[#00693c] italic">VICTOR</span>
          <span className="mt-1 flex items-center gap-1">
            <span className="h-1 w-10 bg-[#ffd20a]" />
            <span className="text-[6px] font-bold tracking-widest text-[#00693c] uppercase">An ESAB brand</span>
          </span>
        </span>
      );
    case "force":
      return (
        <span className="flex items-center -space-x-1">
          {"FORCE".split("").map((c, i) => (
            <span
              key={i}
              className={`flex h-7 w-7 items-center justify-center rounded-full font-display text-sm font-black text-white ${i % 2 ? "bg-black" : "bg-[#c8102e]"}`}
            >
              {c}
            </span>
          ))}
        </span>
      );
  }
}

export default function Brands() {
  const row = [...BRANDS, ...BRANDS];
  return (
    <section className="border-b border-ink/8 bg-cream py-12">
      <Reveal className="container-x mb-8 text-center">
        <h2 className="font-display text-lg font-extrabold tracking-wide text-ink uppercase italic sm:text-xl">
          Top Hardware Brands in One Place
        </h2>
        <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-amber" />
      </Reveal>
      <div className="marquee-mask overflow-hidden">
        <div className="marquee-track animate-marquee flex w-max items-center gap-16 pr-16">
          {row.map((k, i) => (
            <span
              key={`${k}-${i}`}
              className="shrink-0 opacity-75 transition-all duration-300 hover:scale-110 hover:opacity-100"
              aria-hidden={i >= BRANDS.length}
            >
              <BrandMark k={k} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
