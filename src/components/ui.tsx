import { motion, useInView } from "framer-motion";
import { Star, StarHalf } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { cn } from "../utils/cn";

/* ---------- Scroll reveal wrapper ---------- */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-60px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Section heading ---------- */
export function SectionHeading({
  overline,
  title,
  sub,
  dark,
  align = "center",
}: {
  overline: string;
  title: ReactNode;
  sub?: string;
  dark?: boolean;
  align?: "center" | "left";
}) {
  return (
    <Reveal className={cn("max-w-2xl", align === "center" ? "mx-auto text-center" : "")}>
      <p className={cn("overline-tag mb-3", dark ? "text-amber" : "text-rust")}>{overline}</p>
      <h2
        className={cn(
          "font-display text-3xl font-black tracking-tight uppercase sm:text-4xl lg:text-[2.75rem] lg:leading-[1.05]",
          dark ? "text-cream" : "text-ink"
        )}
      >
        {title}
      </h2>
      <div className={cn("mt-4 h-1 w-16 rounded-full bg-amber", align === "center" && "mx-auto")} />
      {sub && (
        <p className={cn("mt-4 text-base sm:text-lg", dark ? "text-sky/70" : "text-ink/60")}>{sub}</p>
      )}
    </Reveal>
  );
}

/* ---------- 3D tilt card ---------- */
export function TiltCard({
  children,
  className,
  max = 7,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${px * max}deg`);
    el.style.setProperty("--rx", `${-py * max}deg`);
    el.style.setProperty("--ty", "-5px");
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--ty", "0px");
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      className={cn("tilt-card", className)}
    >
      {children}
    </div>
  );
}

/* ---------- Animated counter ---------- */
export function Counter({
  to,
  suffix = "",
  duration = 1500,
  className,
}: {
  to: number;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      setVal(Math.round(to * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  return (
    <span ref={ref} className={className}>
      {val.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

/* ---------- Google-style star rating ---------- */
export function Stars({ rating, className }: { rating: number; className?: string }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.25;
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)}>
      {Array.from({ length: 5 }).map((_, i) =>
        i < full ? (
          <Star key={i} className="h-3.5 w-3.5 fill-amber text-amber" />
        ) : i === full && half ? (
          <StarHalf key={i} className="h-3.5 w-3.5 fill-amber text-amber" />
        ) : (
          <Star key={i} className="h-3.5 w-3.5 text-amber/35" />
        )
      )}
    </span>
  );
}
