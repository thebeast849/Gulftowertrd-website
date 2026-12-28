import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, CheckCircle2, Info, MessageCircle, Trash2, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import About from "./components/About";
import Brands from "./components/Brands";
import Categories from "./components/Categories";
import Contact from "./components/Contact";
import Explorer from "./components/Explorer";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import QuoteDrawer, { type QuoteItem } from "./components/QuoteDrawer";
import { CONTACT, catById, type Product } from "./data/catalog";
import { cn } from "./utils/cn";

type Toast = {
  id: number;
  msg: string;
  kind: "success" | "info" | "danger";
  action?: { label: string; fn: () => void };
};

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")";

export default function App() {
  const [quote, setQuote] = useState<QuoteItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeCat, setActiveCat] = useState("all");
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [showTop, setShowTop] = useState(false);
  const toastId = useRef(0);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const pushToast = useCallback((msg: string, kind: Toast["kind"] = "success", action?: Toast["action"]) => {
    const id = ++toastId.current;
    setToasts((t) => [...t.slice(-2), { id, msg, kind, action }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), action ? 5200 : 3200);
  }, []);

  const dismissToast = (id: number) => setToasts((t) => t.filter((x) => x.id !== id));

  /* ---------- quote operations ---------- */
  const addToQuote = (p: Product) => {
    setQuote((q) => {
      const existing = q.find((i) => i.id === p.id);
      if (existing) return q.map((i) => (i.id === p.id ? { ...i, qty: Math.min(999, i.qty + 1) } : i));
      return [...q, { id: p.id, name: p.name, category: catById(p.catId)?.name ?? "", qty: 1 }];
    });
    pushToast(`${p.name} added to quote`);
  };

  const setQty = (id: string, qty: number) =>
    setQuote((q) => q.map((i) => (i.id === id ? { ...i, qty: Math.max(1, Math.min(999, qty)) } : i)));

  const removeItem = (id: string) => {
    const idx = quote.findIndex((i) => i.id === id);
    if (idx === -1) return;
    const item = quote[idx];
    setQuote((q) => q.filter((i) => i.id !== id));
    pushToast(`Removed ${item.name}`, "danger", {
      label: "Undo",
      fn: () =>
        setQuote((q) => {
          if (q.some((i) => i.id === id)) return q;
          const copy = [...q];
          copy.splice(Math.min(idx, copy.length), 0, item);
          return copy;
        }),
    });
  };

  const clearQuote = () => {
    if (quote.length === 0) return;
    const prev = quote;
    setQuote([]);
    pushToast("Quote list cleared", "danger", { label: "Undo", fn: () => setQuote(prev) });
  };

  const quoteDone = () => {
    setQuote([]);
    setDrawerOpen(false);
    pushToast("Quote request sent — we'll be in touch shortly!");
  };

  /* ---------- navigation ---------- */
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const selectCategory = (id: string) => {
    setActiveCat(id);
    requestAnimationFrame(() => scrollTo("products"));
  };

  const quoteCount = quote.reduce((a, b) => a + b.qty, 0);

  return (
    <div className="min-h-screen">
      <Header quoteCount={quoteCount} onQuote={() => setDrawerOpen(true)} />

      <main>
        <Hero onBrowse={() => scrollTo("categories")} onQuote={() => setDrawerOpen(true)} />
        <Brands />
        <Categories onSelect={selectCategory} onQuote={() => setDrawerOpen(true)} />
        <Explorer
          activeCat={activeCat}
          onChangeCat={setActiveCat}
          onAdd={addToQuote}
          onQuote={() => setDrawerOpen(true)}
          quoteCount={quoteCount}
        />
        <About />
        <Contact />
      </main>

      <Footer onNav={scrollTo} onSelect={selectCategory} onQuote={() => setDrawerOpen(true)} />

      <QuoteDrawer
        open={drawerOpen}
        items={quote}
        onClose={() => setDrawerOpen(false)}
        onQty={setQty}
        onRemove={removeItem}
        onClear={clearQuote}
        onDone={quoteDone}
        onBrowse={() => scrollTo("products")}
      />

      {/* floating actions */}
      <div className="fixed right-5 bottom-5 z-40 flex flex-col items-center gap-3">
        <AnimatePresence>
          {showTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 10 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-amber/40 bg-ink text-amber shadow-xl transition-colors hover:bg-steel"
              aria-label="Back to top"
            >
              <ArrowUp className="h-5 w-5" />
            </motion.button>
          )}
        </AnimatePresence>
        <a
          href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent("Hello Gulf Tower Trading! I'd like a quotation.")}`}
          target="_blank"
          rel="noreferrer"
          className="group flex h-13 w-13 items-center justify-center rounded-full bg-[#1da851] text-white shadow-[0_8px_24px_rgba(29,168,81,0.45)] transition-transform hover:scale-110 active:scale-95"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="h-6 w-6" />
        </a>
      </div>

      {/* toasts */}
      <div className="pointer-events-none fixed bottom-5 left-1/2 z-[80] flex w-[calc(100%-2.5rem)] max-w-sm -translate-x-1/2 flex-col items-stretch gap-2">
        <AnimatePresence mode="popLayout">
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 28 }}
              className={cn(
                "pointer-events-auto flex items-center gap-3 rounded-lg border-l-4 bg-ink px-4 py-3 text-cream shadow-[0_16px_40px_rgba(7,22,38,0.5)]",
                t.kind === "success" && "border-amber",
                t.kind === "danger" && "border-danger",
                t.kind === "info" && "border-sky"
              )}
              role="status"
            >
              {t.kind === "success" ? (
                <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-amber" />
              ) : t.kind === "danger" ? (
                <Trash2 className="h-4.5 w-4.5 shrink-0 text-rust-light" />
              ) : (
                <Info className="h-4.5 w-4.5 shrink-0 text-sky" />
              )}
              <p className="flex-1 text-sm leading-snug">{t.msg}</p>
              {t.action && (
                <button
                  onClick={() => {
                    t.action!.fn();
                    dismissToast(t.id);
                  }}
                  className="cursor-pointer font-display text-xs font-bold tracking-wide text-amber uppercase underline-offset-2 hover:underline"
                >
                  {t.action.label}
                </button>
              )}
              <button
                onClick={() => dismissToast(t.id)}
                className="cursor-pointer text-cream/40 transition-colors hover:text-cream"
                aria-label="Dismiss notification"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* film grain */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[75] opacity-[0.05] mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />
    </div>
  );
}
