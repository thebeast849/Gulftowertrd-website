import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Loader2,
  MessageCircle,
  Minus,
  PackageOpen,
  Plus,
  Send,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CONTACT } from "../data/catalog";
import { cn } from "../utils/cn";
import GttLogo from "./GttLogo";

export type QuoteItem = { id: string; name: string; category: string; qty: number };

export default function QuoteDrawer({
  open,
  items,
  onClose,
  onQty,
  onRemove,
  onClear,
  onDone,
  onBrowse,
}: {
  open: boolean;
  items: QuoteItem[];
  onClose: () => void;
  onQty: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onDone: () => void;
  onBrowse: () => void;
}) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [phase, setPhase] = useState<"form" | "sending" | "success">("form");
  const [refCode, setRefCode] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, phase]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const close = () => {
    if (phase === "success") finish();
    else onClose();
  };

  const finish = () => {
    setPhase("form");
    setNotes("");
    onDone();
  };

  const message = (withRef?: string) =>
    [
      withRef ? `Quote request ${withRef} — Gulf Tower Trading` : "Quote request — Gulf Tower Trading",
      ...items.map((i) => `• ${i.name} × ${i.qty}`),
      name && `Name: ${name}`,
      company && `Company: ${company}`,
      phone && `Phone: ${phone}`,
      notes && `Notes: ${notes}`,
    ]
      .filter(Boolean)
      .join("\n");

  const submit = () => {
    const errs: typeof errors = {};
    if (!name.trim()) errs.name = "Please tell us your name.";
    if (!/^[+\d][\d\s()-]{6,}$/.test(phone.trim())) errs.phone = "Enter a valid phone number.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setPhase("sending");
    timer.current = setTimeout(() => {
      setRefCode(`GTT-${String(Date.now()).slice(-6)}`);
      setPhase("success");
    }, 950);
  };

  const totalUnits = items.reduce((a, b) => a + b.qty, 0);
  const inputCls =
    "w-full rounded-md border border-ink/15 bg-white px-3 py-2.5 text-sm text-ink placeholder-ink/35 outline-none transition-colors focus:border-amber";
  const labelCls = "mb-1.5 block font-mono text-[10px] font-semibold tracking-[0.22em] text-ink/55 uppercase";

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[60] bg-abyss/65 backdrop-blur-sm"
            aria-hidden
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="fixed top-0 right-0 bottom-0 z-[65] flex w-full max-w-md flex-col bg-cream shadow-[-24px_0_64px_rgba(7,22,38,0.4)]"
            role="dialog"
            aria-modal="true"
            aria-label="Request quotation"
          >
            {/* header */}
            <div className="flex items-center justify-between border-b-2 border-amber bg-ink px-5 py-4">
              <div className="flex items-center gap-3">
                <GttLogo className="h-11 w-11 drop-shadow-[0_3px_8px_rgba(0,0,0,0.4)]" duration={10} />
                <div>
                  <h2 className="font-display text-base font-black text-cream uppercase">Request Quotation</h2>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-sky/60 uppercase">
                    {items.length} line{items.length === 1 ? "" : "s"} · {totalUnits} unit{totalUnits === 1 ? "" : "s"}
                  </p>
                </div>
              </div>
              <button
                onClick={close}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-white/15 text-cream/75 transition-colors hover:border-amber hover:text-amber"
                aria-label="Close quotation panel"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {phase === "success" ? (
              /* ---------- success ---------- */
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <motion.span
                  initial={{ scale: 0.3, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.1 }}
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-teal/12 text-teal"
                >
                  <CheckCircle2 className="h-11 w-11" />
                </motion.span>
                <h3 className="mt-5 font-display text-2xl font-black text-ink uppercase">Request received</h3>
                <p className="mt-2 rounded-md border border-ink/10 bg-white px-3 py-1.5 font-mono text-sm font-semibold text-rust">
                  {refCode}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink/60">
                  Thank you{name ? `, ${name.split(" ")[0]}` : ""}! Our team will review your{" "}
                  {items.length} item{items.length === 1 ? "" : "s"} and contact you on{" "}
                  <span className="font-semibold text-ink">{phone}</span>.
                </p>
                <a
                  href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message(refCode))}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn mt-7 w-full bg-[#1da851] px-5 py-3 text-white hover:bg-[#178a43]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send a copy via WhatsApp
                </a>
                <button onClick={finish} className="btn mt-3 w-full bg-ink px-5 py-3 text-cream hover:bg-steel">
                  Done
                </button>
              </div>
            ) : (
              <>
                {/* body */}
                <div className="scroll-amber flex-1 overflow-y-auto px-5 py-5">
                  {items.length === 0 ? (
                    <div className="flex flex-col items-center rounded-xl border border-dashed border-ink/20 bg-white/60 px-6 py-12 text-center">
                      <PackageOpen className="h-10 w-10 text-ink/30" />
                      <p className="mt-4 font-display text-base font-bold text-ink">Your quote list is empty</p>
                      <p className="mt-1 text-sm text-ink/55">
                        Add products from the explorer, or just send us a note about what you need.
                      </p>
                      <button
                        onClick={() => {
                          onClose();
                          onBrowse();
                        }}
                        className="btn mt-5 bg-amber px-5 py-2.5 text-ink hover:bg-amber-light"
                      >
                        Browse products
                      </button>
                    </div>
                  ) : (
                    <>
                      <ul className="space-y-2.5">
                        <AnimatePresence initial={false}>
                          {items.map((i) => (
                            <motion.li
                              key={i.id}
                              layout
                              initial={{ opacity: 0, y: 12 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, x: 40 }}
                              transition={{ duration: 0.22 }}
                              className="flex items-center gap-3 rounded-lg border border-ink/10 bg-white p-3 shadow-sm"
                            >
                              <div className="min-w-0 flex-1">
                                <p className="truncate font-display text-sm font-bold text-ink">{i.name}</p>
                                <p className="font-mono text-[10px] tracking-[0.18em] text-rust uppercase">{i.category}</p>
                              </div>
                              <div className="flex items-center gap-1">
                                <button
                                  onClick={() => onQty(i.id, i.qty - 1)}
                                  disabled={i.qty <= 1}
                                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded border border-ink/15 text-ink/70 transition-colors hover:border-amber hover:text-rust disabled:cursor-not-allowed disabled:opacity-30"
                                  aria-label={`Decrease ${i.name} quantity`}
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="w-9 text-center font-mono text-sm font-semibold text-ink">{i.qty}</span>
                                <button
                                  onClick={() => onQty(i.id, i.qty + 1)}
                                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded border border-ink/15 text-ink/70 transition-colors hover:border-amber hover:text-rust"
                                  aria-label={`Increase ${i.name} quantity`}
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                              <button
                                onClick={() => onRemove(i.id)}
                                className="cursor-pointer p-1 text-ink/35 transition-colors hover:text-danger"
                                aria-label={`Remove ${i.name}`}
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </motion.li>
                          ))}
                        </AnimatePresence>
                      </ul>
                      <button
                        onClick={onClear}
                        className="mt-3 cursor-pointer text-xs font-semibold text-ink/45 underline-offset-2 transition-colors hover:text-danger hover:underline"
                      >
                        Clear all items
                      </button>
                    </>
                  )}

                  {/* form */}
                  <div className="mt-6 border-t border-ink/10 pt-5">
                    <p className="font-mono text-[10px] font-semibold tracking-[0.26em] text-ink/45 uppercase">
                      Your details
                    </p>
                    <div className="mt-4 space-y-4">
                      <div>
                        <label htmlFor="q-name" className={labelCls}>Name *</label>
                        <input
                          id="q-name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Ahmed Al Mansouri"
                          className={cn(inputCls, errors.name && "border-danger")}
                        />
                        {errors.name && <p className="mt-1 text-xs font-semibold text-danger">{errors.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="q-company" className={labelCls}>Company</label>
                        <input
                          id="q-company"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Company or site name (optional)"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label htmlFor="q-phone" className={labelCls}>Phone / WhatsApp *</label>
                        <input
                          id="q-phone"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+971 5x xxx xxxx"
                          inputMode="tel"
                          className={cn(inputCls, errors.phone && "border-danger")}
                        />
                        {errors.phone && <p className="mt-1 text-xs font-semibold text-danger">{errors.phone}</p>}
                      </div>
                      <div>
                        <label htmlFor="q-notes" className={labelCls}>Notes</label>
                        <textarea
                          id="q-notes"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          rows={3}
                          placeholder="Sizes, brands, quantities, delivery location…"
                          className={cn(inputCls, "resize-none")}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* footer */}
                <div className="border-t border-ink/10 bg-white px-5 py-4">
                  <button
                    onClick={submit}
                    disabled={phase === "sending"}
                    className="btn w-full bg-amber px-5 py-3.5 text-ink shadow-[0_6px_20px_rgba(255,183,3,0.35)] hover:bg-amber-light active:scale-[0.98] disabled:opacity-70"
                  >
                    {phase === "sending" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending request…
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Send quote request
                      </>
                    )}
                  </button>
                  <p className="mt-3 text-center text-xs text-ink/45">
                    Prefer instant?{" "}
                    <a
                      href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message())}`}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-teal hover:underline"
                    >
                      WhatsApp
                    </a>{" "}
                    or{" "}
                    <a
                      href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Quotation request")}&body=${encodeURIComponent(message())}`}
                      className="font-semibold text-teal hover:underline"
                    >
                      email us
                    </a>{" "}
                    directly.
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
