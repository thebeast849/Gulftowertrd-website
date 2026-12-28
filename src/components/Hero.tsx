import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ClipboardList, MapPin } from "lucide-react";
import { useRef } from "react";
import { CONTACT } from "../data/catalog";
import HeroScene from "./HeroScene";
import { Stars } from "./ui";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Hero({
  onBrowse,
  onQuote,
}: {
  onBrowse: () => void;
  onQuote: () => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.1]);

  return (
    <section id="home" ref={ref} className="blueprint relative overflow-hidden bg-ink">
      {/* atmosphere */}
      <div className="pointer-events-none absolute -top-32 right-[-10%] h-[560px] w-[560px] rounded-full bg-amber/12 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-[-20%] left-[-12%] h-[520px] w-[520px] rounded-full bg-steel-light/25 blur-[130px]" />
      <div className="pointer-events-none absolute top-1/3 left-1/2 h-[300px] w-[300px] rounded-full bg-rust/10 blur-[110px]" />

      <div className="container-x relative grid items-center gap-4 pt-24 pb-10 sm:gap-6 lg:min-h-screen lg:grid-cols-[1fr_1.08fr] lg:gap-4 lg:pt-24 lg:pb-10">
        {/* copy */}
        <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-10">
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div variants={item} className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber/30 bg-amber/8 px-4 py-1.5">
              <MapPin className="h-3.5 w-3.5 text-amber" />
              <span className="font-mono text-[10px] font-semibold tracking-[0.26em] text-amber uppercase">
                Al Hudeeba · Ras Al Khaimah · UAE
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="font-display text-[2.3rem] leading-[1.04] font-black tracking-tight uppercase sm:text-5xl lg:text-[3.2rem] xl:text-[4rem]"
            >
              <span className="block">
                <span className="text-cream">Premium </span>
                <span className="text-amber">Hardware</span>
              </span>
              <span className="block text-balance">
                <span className="text-cream">Solutions for Your </span>
                <span className="relative inline-block text-amber">
                  Needs
                  <span className="absolute -bottom-2 left-0 h-1.5 w-full rounded-full bg-rust sm:-bottom-3" />
                </span>
              </span>
            </motion.h1>

            <motion.p variants={item} className="mt-5 max-w-lg text-[15px] leading-relaxed text-sky/75 sm:mt-7 sm:text-lg">
              Providing quality hardware products for construction, industrial, and commercial
              applications in RAK and across the UAE.
            </motion.p>

            <motion.div variants={item} className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
              <button
                onClick={onBrowse}
                className="btn group bg-amber px-5 py-3 text-ink shadow-[0_8px_28px_rgba(255,183,3,0.35)] hover:bg-amber-light hover:shadow-[0_10px_36px_rgba(255,183,3,0.5)] active:scale-95 sm:px-7 sm:py-3.5"
              >
                Browse Products
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={onQuote}
                className="btn border border-cream/25 px-5 py-3 text-cream hover:border-amber hover:text-amber active:scale-95 sm:px-7 sm:py-3.5"
              >
                <ClipboardList className="h-4 w-4" />
                Get Quotation
              </button>
            </motion.div>

            <motion.div variants={item} className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm sm:mt-9 sm:gap-y-3">
              <span className="flex items-center gap-2">
                <Stars rating={CONTACT.rating} />
                <span className="font-semibold text-cream">{CONTACT.rating}</span>
                <span className="text-sky/60">· {CONTACT.reviews} Google reviews</span>
              </span>
              <span className="hidden h-4 w-px bg-white/15 sm:block" />
              <span className="text-sky/60">
                <span className="font-semibold text-cream">18</span> hardware departments
              </span>
              <span className="hidden h-4 w-px bg-white/15 sm:block" />
              <span className="text-sky/60">
                <span className="font-semibold text-cream">11</span> top brands
              </span>
            </motion.div>

            <motion.div variants={item} className="mt-8 hidden flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] tracking-[0.24em] text-sky/45 uppercase sm:flex">
              {["Bearings", "Power Tools", "Fasteners", "Lubricants"].map((t, i) => (
                <span key={t} className="flex items-center gap-3">
                  {i > 0 && <span className="h-1 w-1 rounded-full bg-amber/60" />}
                  {t}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* 3D scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[320px] sm:h-[460px] lg:h-[620px]"
        >
          <HeroScene />
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.button
        onClick={onBrowse}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        style={{ opacity: textOpacity }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 cursor-pointer flex-col items-center gap-2 lg:flex"
        aria-label="Scroll to products"
      >
        <span className="flex h-9 w-5.5 items-start justify-center rounded-full border border-sky/30 p-1.5">
          <span className="animate-scroll-dot h-1.5 w-1 rounded-full bg-amber" />
        </span>
        <span className="font-mono text-[9px] tracking-[0.3em] text-sky/50 uppercase">Scroll</span>
      </motion.button>

      {/* base line */}
      <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-rust via-amber to-rust" />
    </section>
  );
}
