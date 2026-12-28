import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, ClipboardList, PackageSearch, Plus, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES, PRODUCTS, catById, type Product } from "../data/catalog";
import { cn } from "../utils/cn";
import ProductVisual from "./ProductVisual";
import { SectionHeading } from "./ui";

const PAGE = 12;


export default function Explorer({
  activeCat,
  onChangeCat,
  onAdd,
  onQuote,
  quoteCount,
}: {
  activeCat: string;
  onChangeCat: (id: string) => void;
  onAdd: (p: Product) => void;
  onQuote: () => void;
  quoteCount: number;
}) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"featured" | "az">("featured");
  const [showAll, setShowAll] = useState(false);
  const [added, setAdded] = useState<Record<string, boolean>>({});
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  const barRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    setShowAll(false);
  }, [activeCat, query, sort]);

  useEffect(() => () => Object.values(timers.current).forEach(clearTimeout), []);

  /* keep the active pill in view */
  useEffect(() => {
    const bar = barRef.current;
    const pill = pillRefs.current[activeCat];
    if (bar && pill) {
      bar.scrollTo({
        left: pill.offsetLeft - bar.clientWidth / 2 + pill.clientWidth / 2,
        behavior: "smooth",
      });
    }
  }, [activeCat]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => activeCat === "all" || p.catId === activeCat);
    if (q) {
      list = list.filter((p) =>
        `${p.name} ${catById(p.catId)?.name ?? ""} ${p.specs.join(" ")}`.toLowerCase().includes(q)
      );
    }
    if (sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [activeCat, query, sort]);

  const visible = showAll ? filtered : filtered.slice(0, PAGE);

  const add = (p: Product) => {
    onAdd(p);
    setAdded((s) => ({ ...s, [p.id]: true }));
    clearTimeout(timers.current[p.id]);
    timers.current[p.id] = setTimeout(() => setAdded((s) => ({ ...s, [p.id]: false })), 1400);
  };

  const tabs = [{ id: "all", name: "All Products" }, ...CATEGORIES];

  return (
    <section id="products" className="blueprint relative scroll-mt-20 overflow-hidden bg-ink py-24">
      <div className="pointer-events-none absolute top-[-10%] left-[-8%] h-[420px] w-[420px] rounded-full bg-steel-light/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-[-8%] bottom-[-10%] h-[420px] w-[420px] rounded-full bg-amber/8 blur-[120px]" />

      <div className="container-x relative">
        <SectionHeading
          dark
          overline="Product explorer"
          title={<>Browse the Aisles</>}
          sub="Pick a department, add what you need, then send us your quote request."
        />

        {/* category pills */}
        <div
          ref={barRef}
          className="scroll-amber mt-12 flex gap-2 overflow-x-auto pb-3"
          role="tablist"
          aria-label="Product categories"
        >
          {tabs.map((t) => (
            <button
              key={t.id}
              ref={(el) => {
                pillRefs.current[t.id] = el;
              }}
              role="tab"
              aria-selected={activeCat === t.id}
              onClick={() => onChangeCat(t.id)}
              className={cn(
                "shrink-0 cursor-pointer rounded-full border px-4 py-2 font-display text-xs font-bold tracking-wide whitespace-nowrap uppercase transition-all duration-200",
                activeCat === t.id
                  ? "border-amber bg-amber text-ink shadow-[0_4px_18px_rgba(255,183,3,0.35)]"
                  : "border-white/12 bg-white/5 text-cream/70 hover:border-amber/50 hover:text-cream"
              )}
            >
              {t.name}
            </button>
          ))}
        </div>

        {/* search / sort / count */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-sky/50" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search bearings, drills, oils…"
              className="w-full rounded-md border border-white/12 bg-white/5 py-2.5 pr-9 pl-9 text-sm text-cream placeholder-sky/40 transition-colors outline-none focus:border-amber"
              aria-label="Search products"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-sky/50 hover:text-amber"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-sky/50">
              {filtered.length} item{filtered.length === 1 ? "" : "s"}
            </span>
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as "featured" | "az")}
                className="cursor-pointer appearance-none rounded-md border border-white/12 bg-steel py-2.5 pr-9 pl-3 text-sm font-semibold text-cream transition-colors outline-none focus:border-amber"
                aria-label="Sort products"
              >
                <option value="featured">Featured</option>
                <option value="az">Name A–Z</option>
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-amber" />
            </div>
          </div>
        </div>

        {/* grid */}
        {visible.length > 0 ? (
          <motion.div layout className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {visible.map((p) => {
                const cat = catById(p.catId)!;
                const isAdded = !!added[p.id];

                return (
                  <motion.article
                    key={p.id}
                    layout
                    initial={{ opacity: 0, y: 22, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="group overflow-hidden rounded-xl border border-white/10 bg-cream shadow-[0_6px_24px_rgba(7,22,38,0.35)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_48px_rgba(7,22,38,0.55)]"
                  >
                    <div className="relative h-44 overflow-hidden bg-white">
                      <ProductVisual
                        id={p.id}
                        alt={p.name}
                        className="group-hover:scale-[1.05]"
                      />
                      
                      
                    </div>
                    <div className="p-4">
                      <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-rust uppercase">
                        {cat.name}
                      </p>
                      <h3 className="mt-1 font-display text-[15px] leading-snug font-bold text-ink">{p.name}</h3>
                      
                      <div className="mt-4 flex items-center justify-end gap-2">
                        
                        <button
                          onClick={() => add(p)}
                          className={cn(
                            "btn px-3.5 py-2 text-xs active:scale-95",
                            isAdded ? "bg-teal text-white" : "bg-ink text-cream hover:bg-rust"
                          )}
                        >
                          {isAdded ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                          {isAdded ? "Added" : "Add to quote"}
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="mt-8 flex flex-col items-center rounded-xl border border-dashed border-white/15 bg-white/4 px-6 py-16 text-center">
            <PackageSearch className="h-10 w-10 text-sky/40" />
            <p className="mt-4 font-display text-lg font-bold text-cream">No products match “{query}”</p>
            <p className="mt-1 text-sm text-sky/55">Try another term, or request the part — we&apos;ll source it for you.</p>
            <div className="mt-5 flex gap-3">
              <button onClick={() => setQuery("")} className="btn border border-white/20 px-5 py-2.5 text-cream hover:border-amber hover:text-amber">
                Clear search
              </button>
              <button onClick={onQuote} className="btn bg-amber px-5 py-2.5 text-ink hover:bg-amber-light">
                Request a part
              </button>
            </div>
          </div>
        )}

        {/* show more */}
        {!showAll && filtered.length > PAGE && (
          <div className="mt-10 text-center">
            <button
              onClick={() => setShowAll(true)}
              className="btn border border-amber/50 px-7 py-3 text-amber hover:bg-amber hover:text-ink active:scale-95"
            >
              <ChevronDown className="h-4 w-4" />
              Show all {filtered.length} products
            </button>
          </div>
        )}

        {/* quote nudge */}
        <AnimatePresence>
          {quoteCount > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="mt-10 flex flex-col items-center justify-between gap-4 rounded-xl border border-amber/30 bg-amber/8 px-6 py-4 sm:flex-row"
            >
              <p className="text-sm text-cream/85">
                <span className="font-display font-bold text-amber">{quoteCount} item{quoteCount === 1 ? "" : "s"}</span>{" "}
                on your quote list — send it to us whenever you're ready.
              </p>
              <button onClick={onQuote} className="btn shrink-0 bg-amber px-5 py-2.5 text-ink hover:bg-amber-light active:scale-95">
                <ClipboardList className="h-4 w-4" />
                Review quote
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
