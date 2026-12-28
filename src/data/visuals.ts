/// <reference types="vite/client" />

/**
 * Product imagery resolution, in priority order:
 *  1. A real photo dropped into  src/assets/products/<product-id>.jpg|png|webp
 *  2. A precise crop from the studio group shots in /public/images
 *  3. A "photo coming soon" tile (never a repeated image)
 */

const dropIns = import.meta.glob("../assets/products/*.{jpg,jpeg,png,webp,avif}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const userPhotos: Record<string, string> = {};
for (const [path, url] of Object.entries(dropIns)) {
  const file = path.split("/").pop() ?? "";
  userPhotos[file.replace(/\.[^.]+$/, "").toLowerCase()] = url;
}

type Src = { url: string; w: number; h: number };
const SRC: Record<string, Src> = {
  hand: { url: "/images/cat-handtools.jpg", w: 1568, h: 784 },
  fast: { url: "/images/cat-fasteners.jpg", w: 1536, h: 1024 },
  chain: { url: "/images/cat-chains.jpg", w: 1536, h: 1024 },
  impact: { url: "/images/cat-impact.jpg", w: 1536, h: 1024 },
  drill: { url: "/images/cat-drills.jpg", w: 1568, h: 784 },
  bear: { url: "/images/cat-bearings.jpg", w: 1568, h: 764 },
  oil: { url: "/images/cat-oils.jpg", w: 1536, h: 1024 },
  seal: { url: "/images/cat-seals.jpg", w: 1568, h: 523 },
  belt: { url: "/images/cat-belts.jpg", w: 1568, h: 686 },
};

/* [x, y, width, height] in source pixels */
const CROPS: Record<string, [keyof typeof SRC, [number, number, number, number]]> = {
  "bearings-deep-groove": ["bear", [30, 100, 495, 490]],
  "bearings-tapered": ["bear", [560, 110, 455, 490]],
  "bearings-spherical": ["bear", [1060, 90, 475, 520]],

  "oils-engine": ["oil", [50, 295, 280, 590]],
  "oils-gear": ["oil", [285, 310, 260, 550]],
  "oils-compressor": ["oil", [560, 55, 570, 820]],
  "oils-hydraulic": ["oil", [1185, 290, 315, 610]],

  "seals-oil-seals": ["seal", [30, 65, 445, 385]],
  "seals-gaskets": ["seal", [445, 90, 295, 315]],
  "seals-mechanical": ["seal", [750, 180, 410, 240]],
  "seals-o-rings": ["seal", [1150, 205, 390, 260]],

  "vbelts-classical": ["belt", [15, 245, 620, 330]],
  "pulleys-cast-iron": ["belt", [660, 65, 430, 510]],
  "pulleys-taper-lock": ["belt", [1130, 90, 405, 485]],

  "sprockets-simplex": ["chain", [50, 55, 610, 630]],
  "chains-roller": ["chain", [70, 660, 1440, 340]],

  "hammers-claw": ["hand", [20, 30, 340, 670]],
  "hammers-ball-peen": ["hand", [650, 105, 250, 580]],
  "hammers-club": ["hand", [360, 75, 275, 610]],

  "drillbits-hss": ["fast", [780, 170, 750, 780]],
  "bolts-hex": ["fast", [10, 40, 810, 700]],

  "tapes-standard": ["hand", [905, 370, 365, 340]],
  "tapes-fibreglass": ["hand", [1175, 115, 380, 560]],

  "impact-cordless": ["impact", [30, 135, 420, 675]],
  "impact-electric": ["impact", [860, 475, 630, 470]],

  "drills-electric": ["drill", [5, 170, 572, 580]],
  "drills-cordless": ["drill", [585, 170, 410, 540]],
  "drills-magnetic": ["drill", [1070, 0, 490, 730]],
};

export type Visual =
  | { kind: "photo"; url: string }
  | { kind: "crop"; url: string; aspect: number; size: string; pos: string }
  | { kind: "none" };

/* Product photos stored in /public/images/products/<product-id>.jpg */
const PUBLIC_PHOTOS = new Set([
  "bolts-machine-screws",
  "chains-agricultural",
  "chains-leaf",
  "drillbits-masonry",
  "drillbits-step",
  "garage-cabinets",
  "garage-chargers",
  "garage-jacks",
  "garage-polishers",
  "hammers-sledge",
  "impact-pneumatic",
  "liquids-coolants",
  "liquids-degreasers",
  "silicone-sealants",
  "sprockets-duplex",
  "tapes-steel",
  "compressors-air",
  "welding-auto-helmet",
  "welding-clamp",
  "welding-contact-tip",
  "welding-earth-clamp",
  "welding-electrode-holder",
  "welding-flow-meter",
  "welding-flux-core",
  "welding-gas-cylinder",
  "welding-gas-hose",
  "welding-gas-regulator",
  "welding-gloves",
  "welding-helmet",
  "welding-jacket",
  "welding-mig",
  "welding-rod",
  "welding-stick",
  "welding-tig",
  "welding-tip",
  "welding-wire",
  "welding-wire-feeder",
]);

export function visualFor(id: string): Visual {
  const photo = userPhotos[id.toLowerCase()];
  if (photo) return { kind: "photo", url: photo };
  if (PUBLIC_PHOTOS.has(id)) return { kind: "photo", url: `/images/products/${id}.jpg` };

  const c = CROPS[id];
  if (c) {
    const src = SRC[c[0]];
    const [x, y, w, h] = c[1];
    return {
      kind: "crop",
      url: src.url,
      aspect: w / h,
      size: `${(src.w / w) * 100}% ${(src.h / h) * 100}%`,
      pos: `${(x / (src.w - w)) * 100}% ${(y / (src.h - h)) * 100}%`,
    };
  }
  return { kind: "none" };
}
