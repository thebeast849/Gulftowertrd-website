import { Camera } from "lucide-react";
import { visualFor, type Visual } from "../data/visuals";
import { cn } from "../utils/cn";

/** Renders one product image so it always fits its box without distortion. */
export function VisualView({
  v,
  alt,
  className,
  compact,
}: {
  v: Visual;
  alt: string;
  className?: string;
  compact?: boolean;
}) {
  if (v.kind === "photo") {
    return (
      <img
        src={v.url}
        alt={alt}
        loading="lazy"
        className={cn("h-full w-full object-contain p-2", className)}
      />
    );
  }

  if (v.kind === "crop") {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full items-center justify-center p-2"
        style={{ containerType: "size" }}
      >
        <div
          className={cn("transition-transform duration-500 ease-out", className)}
          style={{
            width: `min(100cqw, calc(100cqh * ${v.aspect}))`,
            aspectRatio: String(v.aspect),
            backgroundImage: `url(${v.url})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: v.size,
            backgroundPosition: v.pos,
          }}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${alt} — photo coming soon`}
      className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-[repeating-linear-gradient(135deg,rgba(11,31,51,0.035)_0_10px,transparent_10px_20px)] text-ink/30"
    >
      <Camera className={compact ? "h-5 w-5" : "h-8 w-8"} strokeWidth={1.4} />
      {!compact && (
        <span className="font-mono text-[9px] tracking-[0.22em] uppercase">Photo coming soon</span>
      )}
    </div>
  );
}

export default function ProductVisual({
  id,
  alt,
  className,
}: {
  id: string;
  alt: string;
  className?: string;
}) {
  return <VisualView v={visualFor(id)} alt={alt} className={className} />;
}
