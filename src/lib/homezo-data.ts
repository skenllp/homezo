/**
 * HOMEZO catalogue — PLACEHOLDER data.
 *
 * No real business information was supplied with the project, so every product,
 * price and story below is clearly marked sample content and must be replaced
 * with verified catalogue data before launch.
 */

import spaceLiving from "@/assets/space-living.jpg";
import spaceBedroom from "@/assets/space-bedroom.jpg";
import spaceDining from "@/assets/space-dining.jpg";
import spaceOffice from "@/assets/space-office.jpg";
import spaceAppliances from "@/assets/space-appliances.jpg";
import prodSofa from "@/assets/prod-sofa.jpg";
import prodTable from "@/assets/prod-table.jpg";
import prodArmchair from "@/assets/prod-armchair.jpg";
import prodSideboard from "@/assets/prod-sideboard.jpg";
import prodChair from "@/assets/prod-chair.jpg";
import appFridge from "@/assets/app-fridge.jpg";
import appWasher from "@/assets/app-washer.jpg";
import appMicro from "@/assets/app-micro.jpg";
import appOven from "@/assets/app-oven.jpg";
import roomWeek from "@/assets/room-week.jpg";

export const PLACEHOLDER_NOTE =
  "Sample catalogue — products, prices and imagery are placeholders.";

export type Space = {
  id: string;
  name: string;
  image: string;
  note: string;
};

export const spaces: Space[] = [
  { id: "living-room", name: "Living Room", image: spaceLiving, note: "Sofas, seating, tables" },
  { id: "bedroom", name: "Bedroom", image: spaceBedroom, note: "Beds, storage, side tables" },
  { id: "dining", name: "Dining", image: spaceDining, note: "Tables, chairs, sideboards" },
  { id: "home-office", name: "Home Office", image: spaceOffice, note: "Desks, chairs, shelving" },
  { id: "appliances", name: "Appliances", image: spaceAppliances, note: "Kitchen and laundry" },
];

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  hoverImage: string;
  description: string;
  group: "furniture" | "appliance";
};

const inr = (n: number) => n;

export const products: Product[] = [
  {
    id: "luna-sofa",
    name: "Luna Sofa",
    category: "Living Room",
    price: inr(68900),
    image: prodSofa,
    hoverImage: spaceLiving,
    description:
      "A curved three-seater in cream boucle on a solid walnut base. Balanced proportions, soft edges, built for long evenings.",
    group: "furniture",
  },
  {
    id: "aura-coffee-table",
    name: "Aura Coffee Table",
    category: "Living Room",
    price: inr(18900),
    image: prodTable,
    hoverImage: roomWeek,
    description:
      "A low round table in dark walnut with a chamfered edge and column legs — quiet centre of gravity for a living room.",
    group: "furniture",
  },
  {
    id: "vera-armchair",
    name: "Vera Armchair",
    category: "Living Room",
    price: inr(24900),
    image: prodArmchair,
    hoverImage: spaceLiving,
    description:
      "A compact lounge chair with a deep seat, sage-grey weave and tapered walnut legs. Reading chair first, statement second.",
    group: "furniture",
  },
  {
    id: "siena-sideboard",
    name: "Siena Sideboard",
    category: "Dining",
    price: inr(32900),
    image: prodSideboard,
    hoverImage: spaceDining,
    description:
      "Slatted walnut doors, soft-close drawers and a full-length top for lamps, ceramics and everyday clutter.",
    group: "furniture",
  },
  {
    id: "noir-dining-chair",
    name: "Noir Dining Chair",
    category: "Dining",
    price: inr(12900),
    image: prodChair,
    hoverImage: spaceDining,
    description:
      "A sculpted shell in charcoal weave on walnut legs. Comfortable enough to stay at the table after the plates are cleared.",
    group: "furniture",
  },
  {
    id: "frost-refrigerator",
    name: "Frost 560 Refrigerator",
    category: "Appliances",
    price: inr(54900),
    image: appFridge,
    hoverImage: spaceAppliances,
    description:
      "French-door refrigeration with an inverter compressor and stainless finish designed to sit flush with cabinetry.",
    group: "appliance",
  },
  {
    id: "lava-washing-machine",
    name: "Lava Front Load Washer",
    category: "Appliances",
    price: inr(29900),
    image: appWasher,
    hoverImage: spaceAppliances,
    description: "A quiet front-load washer with a low-vibration drum and compact utility footprint.",
    group: "appliance",
  },
  {
    id: "heat-pro-microwave",
    name: "Heat Pro Microwave",
    category: "Appliances",
    price: inr(12900),
    image: appMicro,
    hoverImage: spaceAppliances,
    description: "Convection microwave in matte black with a flat interior and minimal control face.",
    group: "appliance",
  },
  {
    id: "aero-built-in-oven",
    name: "Aero Built-In Oven",
    category: "Appliances",
    price: inr(32900),
    image: appOven,
    hoverImage: spaceAppliances,
    description: "Built-in electric oven with fan-assisted heat and a brushed steel front for integrated kitchens.",
    group: "appliance",
  },
];

export const productById = (id: string) => products.find((p) => p.id === id);

export const editProducts = ["luna-sofa", "aura-coffee-table", "siena-sideboard", "vera-armchair"]
  .map(productById)
  .filter((p): p is Product => Boolean(p));

export const bestSellers = ["vera-armchair", "aura-coffee-table", "noir-dining-chair", "siena-sideboard"]
  .map(productById)
  .filter((p): p is Product => Boolean(p));

export const applianceLead = productById("frost-refrigerator")!;
export const applianceSupport = ["aero-built-in-oven", "lava-washing-machine", "heat-pro-microwave"]
  .map(productById)
  .filter((p): p is Product => Boolean(p));

export const formatPrice = (value: number) =>
  `₹ ${value.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

export const principles = [
  {
    index: "01",
    title: "Comfort",
    body: "Seat depths, cushion density and heights chosen for how rooms are actually used.",
  },
  {
    index: "02",
    title: "Quality",
    body: "Solid wood frames, tested joinery and finishes selected to age instead of wear out.",
  },
  {
    index: "03",
    title: "Value",
    body: "Considered design at a price that stays honest across the whole home.",
  },
];

export const philosophyPillars = ["Comfort", "Quality", "Function", "Value"];

/** No verified customer testimonials were supplied — these are empty placeholder slots. */
export const customerStorySlots = [
  { id: "slot-1", label: "Customer story 01" },
  { id: "slot-2", label: "Customer story 02" },
  { id: "slot-3", label: "Customer story 03" },
];

export const roomHotspots = [
  { id: "sofa", label: "Modular Sofa", x: 38, y: 62 },
  { id: "coffee-table", label: "Coffee Table", x: 68, y: 74 },
  { id: "side-table", label: "Side Table", x: 14, y: 58 },
];
