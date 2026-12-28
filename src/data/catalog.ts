export type Category = {
  id: string;
  name: string;
  blurb: string;
};

export type Product = {
  id: string;
  sku: string;
  name: string;
  catId: string;
  specs: string[];
};

/* The 16 departments — as shown on the store's own category list */
export const CATEGORIES: Category[] = [
  { id: "bearings", name: "Bearings", blurb: "Deep groove, tapered & spherical" },
  { id: "oils", name: "Oils", blurb: "Engine, gear, compressor & hydraulic" },
  { id: "seals", name: "Seals", blurb: "Oil seals, gaskets & O-rings" },
  { id: "vbelts", name: "V-Belts", blurb: "Classical & wedge belts" },
  { id: "pulleys", name: "Pulleys", blurb: "Cast iron & taper lock" },
  { id: "sprockets", name: "Sprockets", blurb: "Simplex, duplex & triplex" },
  { id: "chains", name: "Chains", blurb: "Roller, conveyor, leaf & agricultural" },
  { id: "garage", name: "Garage Tools", blurb: "Jacks, cabinets & chargers" },
  { id: "liquids", name: "Liquids", blurb: "Coolants, brake & transmission" },
  { id: "silicone", name: "Silicone Products", blurb: "Sealants, gasket makers & RTV" },
  { id: "hammers", name: "Hammers", blurb: "Claw, sledge, ball peen & club" },
  { id: "drillbits", name: "Drill Bits", blurb: "HSS, masonry, SDS & step" },
  { id: "bolts", name: "Bolts and Nuts", blurb: "Hex, carriage, wing & lock" },
  { id: "tapes", name: "Measuring Tapes", blurb: "Standard, fibreglass & steel" },
  { id: "impact", name: "Impact Wrenches", blurb: "Electric, pneumatic & cordless" },
  { id: "drills", name: "Drill Machines", blurb: "Electric, cordless, magnetic & hammer" },
  { id: "welding", name: "Welding Equipment & Accessories", blurb: "Welders, helmets, consumables & accessories" },
  { id: "compressors", name: "Air Compressors", blurb: "Portable & workshop compressors" },
];

type Row = [catId: string, key: string, name: string];

/* One entry per product type. Keys are used for photo lookup — do not rename. */
const RAW: Row[] = [
  ["bearings", "deep-groove", "Deep Groove Ball Bearings"],
  ["bearings", "tapered", "Tapered Roller Bearings"],
  ["bearings", "spherical", "Spherical Roller Bearings"],
  ["oils", "engine", "Engine Oils"],
  ["oils", "gear", "Gear Oils"],
  ["oils", "compressor", "Compressor Oils"],
  ["oils", "hydraulic", "Hydraulic Oils"],
  ["seals", "oil-seals", "Oil Seals"],
  ["seals", "gaskets", "Gaskets"],
  ["seals", "mechanical", "Mechanical Seals"],
  ["seals", "o-rings", "O-Rings"],
  ["vbelts", "classical", "Classical V-Belts"],
  ["vbelts", "wedge", "Wedge V-Belts"],
  ["pulleys", "cast-iron", "V-Belt Pulleys"],
  ["pulleys", "taper-lock", "Taper Lock Pulleys"],
  ["sprockets", "simplex", "Simplex Sprockets"],
  ["sprockets", "duplex", "Duplex Sprockets"],
  ["sprockets", "triplex", "Triplex Sprockets"],
  ["sprockets", "taper-lock", "Taper Lock Sprockets"],
  ["chains", "roller", "Roller Chains"],
  ["chains", "conveyor", "Conveyor Chains"],
  ["chains", "leaf", "Leaf Chains"],
  ["chains", "agricultural", "Agricultural Chains"],
  ["garage", "jacks", "Hydraulic Jacks"],
  ["garage", "cabinets", "Tool Cabinets"],
  ["garage", "creepers", "Creepers and Seats"],
  ["garage", "chargers", "Battery Chargers"],
  ["garage", "polishers", "Car Polishers"],
  ["liquids", "coolants", "Coolants"],
  ["liquids", "brake", "Brake Fluids"],
  ["liquids", "transmission", "Transmission Fluids"],
  ["liquids", "degreasers", "Degreasers"],
  ["silicone", "sealants", "Silicone Sealants"],
  ["silicone", "gasket-makers", "Gasket Makers"],
  ["silicone", "rtv", "RTV Silicone Adhesives"],
  ["hammers", "claw", "Claw Hammers"],
  ["hammers", "sledge", "Sledge Hammers"],
  ["hammers", "ball-peen", "Ball Peen Hammers"],
  ["hammers", "club", "Club Hammers"],
  ["drillbits", "hss", "HSS Drill Bits"],
  ["drillbits", "masonry", "Masonry Drill Bits"],
  ["drillbits", "sds", "SDS Drill Bits"],
  ["drillbits", "step", "Step Drill Bits"],
  ["bolts", "hex", "Hex Bolts"],
  ["bolts", "carriage", "Carriage Bolts"],
  ["bolts", "machine-screws", "Machine Screws"],
  ["bolts", "wing-nuts", "Wing Nuts"],
  ["bolts", "lock-nuts", "Lock Nuts"],
  ["tapes", "standard", "Standard Measuring Tapes"],
  ["tapes", "fibreglass", "Fiberglass Measuring Tapes"],
  ["tapes", "steel", "Steel Measuring Tapes"],
  ["impact", "electric", "Electric Impact Wrenches"],
  ["impact", "pneumatic", "Pneumatic Impact Wrenches"],
  ["impact", "cordless", "Cordless Impact Wrenches"],
  ["drills", "electric", "Electric Drill Machines"],
  ["drills", "cordless", "Cordless Drills"],
  ["drills", "magnetic", "Magnetic Drill Machines"],
  ["drills", "hammer", "Hammer Drills"],
  ["welding", "mig", "MIG Welder"],
  ["welding", "tig", "TIG Welder"],
  ["welding", "stick", "Stick Welder"],
  ["welding", "flux-core", "Flux Core Welder"],
  ["welding", "helmet", "Welding Helmet"],
  ["welding", "auto-helmet", "Auto Darkening Helmet"],
  ["welding", "gloves", "Welding Gloves"],
  ["welding", "jacket", "Welding Jacket"],
  ["welding", "wire", "Welding Wire"],
  ["welding", "rod", "Welding Rod"],
  ["welding", "tip", "Welding Tip"],
  ["welding", "contact-tip", "Contact Tip"],
  ["welding", "gas-regulator", "Gas Regulator"],
  ["welding", "gas-cylinder", "Gas Cylinder"],
  ["welding", "flow-meter", "Flow Meter"],
  ["welding", "gas-hose", "Gas Hose"],
  ["welding", "clamp", "Welding Clamp"],
  ["welding", "earth-clamp", "Earth Clamp"],
  ["welding", "electrode-holder", "Electrode Holder"],
  ["welding", "wire-feeder", "Wire Feed Roller"],
  ["compressors", "air", "Air Compressors"],
];

export const PRODUCTS: Product[] = RAW.map(([catId, key, name]) => ({
  id: `${catId}-${key}`,
  sku: "",
  name,
  catId,
  specs: [],
}));

export const catById = (id: string) => CATEGORIES.find((c) => c.id === id);
export const productsIn = (catId: string) => PRODUCTS.filter((p) => p.catId === catId);

export const BRANDS = [
  "bosch", "dewalt", "makita", "stanley", "hikoki", "fag",
  "kingtony", "kiswel", "tto", "victor", "force",
] as const;

export const CONTACT = {
  phones: ["+971 7222 1880", "+971 50 523 8147", "+971 50 543 6117"],
  email: "info@gulftowertrd.ae",
  addressLine1: "Al Hudeeba, Ras Al Khaimah",
  addressLine2: "United Arab Emirates",
  arabicName: "شركة برج الخليج للتجارة",
  hours: [
    { days: "Saturday – Thursday", time: "8:00 am – 1:00 pm · 4:00 – 8:30 pm" },
    { days: "Friday", time: "8:00 am – 12:00 pm" },
  ],
  /* Directions to the store (GPS 25.8046643, 55.9793467) */
  mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=25.8046643,55.9793467&travelmode=driving",
  /* WhatsApp: +971 50 543 6117 */
  whatsapp: "971505436117",
  rating: 4.3,
  reviews: 141,
};
