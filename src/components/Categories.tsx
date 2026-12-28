import { ArrowRight, ArrowUpRight, PackageSearch } from "lucide-react";
import { CATEGORIES, productsIn } from "../data/catalog";
import { visualFor } from "../data/visuals";
import { VisualView } from "./ProductVisual";
import { Reveal, SectionHeading, TiltCard } from "./ui";

/* Up to three of the category's own product shots, side by side */
function Collage({ catId, name }: { catId: string; name: string }) {
  const shots = productsIn(catId)
    .map((p) => ({ p, v: visualFor(p.id) }))
    .filter((s) => s.v.kind !== "none")
    .slice(0, 3);

  if (shots.length === 0) {
    return <VisualView v={{ kind: "none" }} alt={name} />;
  }
  return (
    <div className="flex h-full items-stretch gap-0.5 px-1 pt-2 pb-1">
      {shots.map(({ p, v }) => (
        <div
          key={p.id}
          className="min-w-0 flex-1 transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        >
          <VisualView v={v} alt={p.name} compact />
        </div>
      ))}
    </div>
  );
}

export default function Categories({
  onSelect,
  onQuote,
}: {
  onSelect: (id: string) => void;
  onQuote: () => void;
}) {
  return (
    <section id="categories" className="paper-grid relative scroll-mt-20 overflow-hidden bg-paper py-24">
      <span
        aria-hidden
        className="text-outline pointer-events-none absolute top-6 left-1/2 -translate-x-1/2 font-display text-[19vw] font-black tracking-tight whitespace-nowrap uppercase select-none lg:text-[11rem]"
      >
        Hardware
      </span>

      <div className="container-x relative">
        <SectionHeading
          overline="What we stock"
          title={<>Our Categories</>}
          sub="Eighteen departments under one roof — explore our wide range of product categories."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.id} delay={(i % 4) * 0.07} y={34}>
              <TiltCard
                onClick={() => onSelect(c.id)}
                className="group cursor-pointer overflow-hidden rounded-xl border border-ink/8 bg-white shadow-[0_2px_10px_rgba(11,31,51,0.06)] hover:shadow-[0_22px_48px_rgba(11,31,51,0.16)]"
              >
                <div className="relative h-32 overflow-hidden bg-white sm:h-40">
                  <Collage catId={c.id} name={c.name} />
                  <span className="absolute top-3 right-3 rounded bg-ink/85 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber backdrop-blur-sm">
                    {productsIn(c.id).length} types
                  </span>
                  <span className="absolute right-3.5 bottom-3.5 flex h-7 w-7 translate-y-2 items-center justify-center rounded-full bg-amber text-ink opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="border-t border-ink/6 px-4 py-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-ink sm:text-[15px]">{c.name}</h3>
                    <ArrowRight className="h-4 w-4 shrink-0 text-rust transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                  <p className="mt-1 truncate text-xs text-ink/50">{c.blurb}</p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex flex-col items-center justify-between gap-4 rounded-xl border border-ink/10 bg-cream px-6 py-5 sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-steel text-amber">
              <PackageSearch className="h-5 w-5" />
            </span>
            <p className="text-sm text-ink/70">
              <span className="font-display font-bold text-ink">Can&apos;t find a part?</span> Send us the part details and we'll check
              availability for you.
            </p>
          </div>
          <button
            onClick={onQuote}
            className="btn shrink-0 bg-steel px-5 py-2.5 text-cream hover:bg-ink active:scale-95"
          >
            Request a part
          </button>
        </Reveal>
      </div>
    </section>
  );
}
