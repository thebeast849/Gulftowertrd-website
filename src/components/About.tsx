import { motion, useScroll, useTransform } from "framer-motion";
import { BadgeCheck, ShieldCheck, Truck, Users } from "lucide-react";
import { useRef } from "react";
import { CONTACT } from "../data/catalog";
import { Counter, Reveal, SectionHeading } from "./ui";

const STATS = [
  { to: 18, suffix: "", label: "Hardware departments" },
  { to: 11, suffix: "", label: "Top brands stocked" },
  { to: 141, suffix: "", label: "Google reviews" },
];

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Quality Products",
    desc: "We source only the highest quality hardware products from trusted manufacturers.",
  },
  {
    icon: Users,
    title: "Expert Advice",
    desc: "Our team of experts can help you find the right hardware solutions for your needs.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    desc: "We offer quick and reliable delivery services across RAK and the UAE.",
  },
  {
    icon: BadgeCheck,
    title: "Customer Satisfaction",
    desc: "Your satisfaction is our priority, with excellent after-sales support.",
  },
];

export default function About() {
  const imgRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: imgRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [46, -46]);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1.02, 1.12]);

  return (
    <section id="about" className="scroll-mt-20">
      {/* stats band */}
      <div className="border-t border-amber/20 bg-abyss">
        <div className="container-x grid grid-cols-3 gap-y-10 py-14">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center">
              <Counter
                to={s.to}
                suffix={s.suffix}
                className="font-display text-4xl font-black tracking-tight text-amber sm:text-5xl"
              />
              <p className="mt-2 font-mono text-[11px] tracking-[0.26em] text-sky/60 uppercase">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>

      {/* about body */}
      <div className="paper-grid relative overflow-hidden bg-paper py-24">
        <span
          aria-hidden
          className="text-outline pointer-events-none absolute right-[-2%] bottom-0 font-display text-[16vw] font-black uppercase select-none lg:text-[9rem]"
        >
          Hardware
        </span>

        <div className="container-x relative grid items-center gap-14 lg:grid-cols-2">
          {/* storefront with parallax */}
          <div ref={imgRef} className="relative">
            <div className="absolute -bottom-4 -left-4 hidden h-full w-full rounded-2xl border-2 border-amber sm:block" />
            <motion.div style={{ y }} className="relative">
              <div className="relative overflow-hidden rounded-2xl shadow-[0_28px_64px_rgba(11,31,51,0.28)]">
                <motion.img
                  src="/images/storefront.jpg"
                  alt="Gulf Tower Trading Co. storefront in Al Hudeeba, Ras Al Khaimah"
                  style={{ scale: imgScale }}
                  className="aspect-[7/5] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
                <span
                  dir="rtl"
                  className="absolute top-4 right-4 rounded-lg bg-cream/95 px-4 py-1.5 text-base font-bold text-rust shadow-lg backdrop-blur-sm"
                >
                  {CONTACT.arabicName}
                </span>
              </div>
              <div className="absolute -bottom-6 left-5 rounded-xl border border-amber/40 bg-ink px-5 py-4 shadow-2xl sm:left-8">
                <p className="font-display text-2xl font-black text-amber">Ras Al Khaimah</p>
                <p className="mt-0.5 font-mono text-[10px] tracking-[0.22em] text-sky/70 uppercase">
                  Al Hudeeba · Ras Al Khaimah
                </p>
              </div>
            </motion.div>
            <p className="mt-12 text-xs text-ink/45 sm:mt-14">
              Gulf Tower Trading Co. LLC · Al Hudeeba, Ras Al Khaimah, UAE.
            </p>
          </div>

          {/* copy + features */}
          <div>
            <SectionHeading
              align="left"
              overline="About us"
              title={
                <>
                  Your Trusted <span className="text-rust">Hardware Partner</span>
                </>
              }
              sub="With years of experience in the hardware industry, we provide top-quality products and exceptional service to our customers in RAK and across the UAE."
            />
            <div className="mt-9 grid gap-6 sm:grid-cols-2">
              {FEATURES.map((f, i) => (
                <Reveal key={f.title} delay={i * 0.08}>
                  <div className="group flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-steel text-amber shadow-md transition-all duration-300 group-hover:-rotate-6 group-hover:bg-rust">
                      <f.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-[15px] font-bold text-ink">{f.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink/60">{f.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
