import type { StationId } from "./stations";

export type OrderSource = "zomato" | "swiggy" | "dine-in" | "takeaway";

export type OrderItem = {
  id: string;
  name: string;
  qty: number;
  bumped: boolean;
  notes?: string;
};

export type Order = {
  id: string;
  number: number;
  placedAt: string; // display only for mock
  minutesAgo: number;
  source: OrderSource;
  extId?: string;
  instructions?: string;
  items: OrderItem[];
};

const baseOrder = (
  number: number,
  minutesAgo: number,
  source: OrderSource,
  items: Omit<OrderItem, "id" | "bumped">[],
  extras: Partial<Order> = {},
): Order => ({
  id: `ord-${number}`,
  number,
  placedAt: formatTime(minutesAgo),
  minutesAgo,
  source,
  items: items.map((it, i) => ({
    ...it,
    id: `ord-${number}-it-${i}`,
    bumped: false,
  })),
  ...extras,
});

// Deterministic: anchors mock orders to a fixed 12:00 PM reference so
// server and client render identical strings (avoids hydration mismatch).
function formatTime(minutesAgo: number) {
  const REFERENCE_MINUTES_FROM_MIDNIGHT = 12 * 60; // 12:00 PM
  const totalMinutes =
    (REFERENCE_MINUTES_FROM_MIDNIGHT - minutesAgo + 24 * 60) % (24 * 60);
  const h24 = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  const h12 = ((h24 + 11) % 12) + 1;
  const ampm = h24 < 12 ? "AM" : "PM";
  return `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${ampm}`;
}

type KitchenStationId = Extract<
  StationId,
  "south" | "north" | "snacks" | "delivery"
>;

const ordersByStation: Record<KitchenStationId, Order[]> = {
  south: [
    baseOrder(
      102,
      3,
      "dine-in",
      [
        { name: "Masala Dosa", qty: 1 },
        { name: "Idli Wada", qty: 2 },
        { name: "Extra Sambhar", qty: 1 },
      ],
      { instructions: "Less spicy" },
    ),
    baseOrder(103, 5, "zomato", [
      { name: "Masala Dosa", qty: 1 },
      { name: "Idli Wada", qty: 2 },
      { name: "Extra Sambhar", qty: 1 },
    ], { extId: "Z-8036701199" }),
    baseOrder(107, 8, "swiggy", [
      { name: "Plain Dosa", qty: 2 },
      { name: "Filter Coffee", qty: 2 },
    ], { extId: "S-235892941" }),
    baseOrder(110, 12, "takeaway", [
      { name: "Rava Dosa", qty: 1 },
      { name: "Uttapam", qty: 1 },
      { name: "Extra Chutney", qty: 2 },
    ]),
  ],
  north: [
    baseOrder(201, 2, "dine-in", [
      { name: "Butter Naan", qty: 4 },
      { name: "Paneer Butter Masala", qty: 1 },
      { name: "Dal Tadka", qty: 1 },
    ]),
    baseOrder(202, 6, "zomato", [
      { name: "Chicken Biryani", qty: 2 },
      { name: "Raita", qty: 1 },
    ], { extId: "Z-8036702201", instructions: "Extra onion" }),
    baseOrder(205, 9, "swiggy", [
      { name: "Tandoori Roti", qty: 6 },
      { name: "Shahi Paneer", qty: 1 },
      { name: "Jeera Rice", qty: 1 },
    ], { extId: "S-235892998" }),
  ],
  snacks: [
    baseOrder(301, 1, "dine-in", [
      { name: "Crispy Masala Burger", qty: 2 },
      { name: "Regular Fries", qty: 2 },
      { name: "Coke 250ml", qty: 2 },
    ]),
    baseOrder(303, 4, "swiggy", [
      { name: "Farm Aloo Tikki", qty: 1 },
      { name: "Super Freak", qty: 2 },
      { name: "Farm Aloo Tikki Wrap", qty: 1 },
    ], { extId: "S-235892941819663" }),
    baseOrder(305, 7, "zomato", [
      { name: "Masala Lemonade", qty: 1 },
      { name: "9 Pcs Chicken Fingers", qty: 1 },
    ], { extId: "Z-8036703050", instructions: "Send cutlery" }),
  ],
  delivery: [
    baseOrder(352, 2, "swiggy", [
      { name: "Crispy Masala", qty: 7 },
      { name: "Regular Fries", qty: 7 },
      { name: "Coke 250ml", qty: 7 },
    ], { extId: "S-235892941800001" }),
    baseOrder(353, 5, "zomato", [
      { name: "Super Freak", qty: 1 },
      { name: "Regular Fries", qty: 1 },
      { name: "Farm Aloo Tikki", qty: 1 },
    ], { extId: "Z-8036701199", instructions: "Send cutlery" }),
    baseOrder(354, 7, "swiggy", [
      { name: "Farm Aloo Tikki", qty: 1 },
      { name: "Super Freak", qty: 2 },
      { name: "Farm Aloo Tikki Wrap", qty: 1 },
    ], { extId: "S-235892941819663" }),
    baseOrder(355, 9, "zomato", [
      { name: "Crispy Masala", qty: 1 },
      { name: "Regular Fries", qty: 1 },
      { name: "Cheese Slice", qty: 1 },
    ], { extId: "Z-8036703055" }),
  ],
};

export function getMockOrders(station: StationId): Order[] {
  const list = ordersByStation[station as KitchenStationId] ?? [];
  return list.map((o) => ({
    ...o,
    items: o.items.map((i) => ({ ...i })),
  }));
}

// CDS view: items that are prepared and awaiting delivery/pickup.
// Orders whose items are all delivered are omitted entirely.
export type CdsItem = { id: string; name: string; qty: number };
export type CdsOrder = {
  id: string;
  number: number;
  placedAt: string;
  minutesAgo: number;
  source: OrderSource;
  extId?: string;
  items: CdsItem[];
};

type CdsSeed = {
  number: number;
  minutesAgo: number;
  source: OrderSource;
  extId?: string;
  items: { name: string; qty: number }[];
};

const cdsSeeds: CdsSeed[] = [
  { number: 352, minutesAgo: 2, source: "swiggy", extId: "S-235892941800001", items: [
    { name: "Crispy Masala", qty: 7 },
    { name: "Regular Fries", qty: 7 },
    { name: "Coke 250ml", qty: 7 },
  ]},
  { number: 353, minutesAgo: 4, source: "zomato", extId: "Z-8036701199", items: [
    { name: "Super Freak", qty: 1 },
    { name: "Regular Fries", qty: 1 },
    { name: "Farm Aloo Tikki", qty: 1 },
  ]},
  { number: 354, minutesAgo: 5, source: "swiggy", extId: "S-235892941819663", items: [
    { name: "Farm Aloo Tikki", qty: 1 },
    { name: "Super Freak", qty: 2 },
    { name: "Farm Aloo Tikki Wrap", qty: 1 },
  ]},
  { number: 355, minutesAgo: 6, source: "dine-in", items: [
    { name: "Crispy Masala", qty: 1 },
    { name: "Regular Fries", qty: 1 },
    { name: "Cheese Slice", qty: 1 },
  ]},
  { number: 356, minutesAgo: 7, source: "zomato", extId: "Z-8036703056", items: [
    { name: "Masala Lemonade", qty: 1 },
  ]},
  { number: 357, minutesAgo: 8, source: "dine-in", items: [
    { name: "Farm Spicy Chicken", qty: 1 },
    { name: "9 Pcs Chicken Fingers", qty: 1 },
    { name: "Lemon Ice Tea", qty: 1 },
  ]},
  { number: 358, minutesAgo: 9, source: "takeaway", items: [
    { name: "Butter Naan", qty: 4 },
    { name: "Paneer Butter Masala", qty: 1 },
  ]},
  { number: 359, minutesAgo: 10, source: "swiggy", extId: "S-235892998", items: [
    { name: "Masala Dosa", qty: 2 },
    { name: "Filter Coffee", qty: 2 },
  ]},
  { number: 360, minutesAgo: 11, source: "zomato", extId: "Z-8036703060", items: [
    { name: "Chicken Biryani", qty: 2 },
    { name: "Raita", qty: 1 },
  ]},
  { number: 361, minutesAgo: 12, source: "dine-in", items: [
    { name: "Rava Dosa", qty: 1 },
    { name: "Uttapam", qty: 1 },
  ]},
  { number: 362, minutesAgo: 13, source: "swiggy", extId: "S-235893001", items: [
    { name: "Tandoori Roti", qty: 6 },
    { name: "Shahi Paneer", qty: 1 },
    { name: "Jeera Rice", qty: 1 },
  ]},
  { number: 363, minutesAgo: 14, source: "takeaway", items: [
    { name: "Veg Sandwich", qty: 2 },
  ]},
  { number: 364, minutesAgo: 15, source: "zomato", extId: "Z-8036703064", items: [
    { name: "Paneer Tikka", qty: 2 },
    { name: "Mint Chutney", qty: 1 },
  ]},
  { number: 365, minutesAgo: 16, source: "swiggy", extId: "S-235893065", items: [
    { name: "Veg Hakka Noodles", qty: 2 },
    { name: "Manchurian Dry", qty: 1 },
  ]},
  { number: 366, minutesAgo: 17, source: "dine-in", items: [
    { name: "Masala Chai", qty: 4 },
    { name: "Samosa", qty: 6 },
  ]},
  { number: 367, minutesAgo: 18, source: "takeaway", items: [
    { name: "Cheese Pizza", qty: 1 },
    { name: "Garlic Bread", qty: 1 },
    { name: "Pepsi 500ml", qty: 1 },
  ]},
  { number: 368, minutesAgo: 19, source: "zomato", extId: "Z-8036703068", items: [
    { name: "Gulab Jamun (6pc)", qty: 1 },
    { name: "Rasmalai (4pc)", qty: 1 },
  ]},
  { number: 369, minutesAgo: 20, source: "swiggy", extId: "S-235893069", items: [
    { name: "Chicken 65", qty: 1 },
    { name: "Veg Fried Rice", qty: 1 },
  ]},
  { number: 370, minutesAgo: 21, source: "dine-in", items: [
    { name: "Plain Dosa", qty: 3 },
    { name: "Sambhar Bowl", qty: 2 },
    { name: "Coconut Chutney", qty: 2 },
  ]},
  { number: 371, minutesAgo: 22, source: "zomato", extId: "Z-8036703071", items: [
    { name: "Veg Thali", qty: 1 },
  ]},
  { number: 372, minutesAgo: 23, source: "swiggy", extId: "S-235893072", items: [
    { name: "Mutton Biryani", qty: 1 },
    { name: "Boondi Raita", qty: 1 },
    { name: "Gulab Jamun (2pc)", qty: 1 },
  ]},
  { number: 373, minutesAgo: 24, source: "takeaway", items: [
    { name: "Veg Burger", qty: 2 },
    { name: "Peri Peri Fries", qty: 1 },
  ]},
  { number: 374, minutesAgo: 25, source: "dine-in", items: [
    { name: "Cold Coffee", qty: 2 },
    { name: "Chocolate Brownie", qty: 1 },
  ]},
  { number: 375, minutesAgo: 26, source: "zomato", extId: "Z-8036703075", items: [
    { name: "Paneer Butter Masala", qty: 1 },
    { name: "Butter Roti", qty: 6 },
    { name: "Jeera Rice", qty: 1 },
  ]},
  { number: 376, minutesAgo: 27, source: "swiggy", extId: "S-235893076", items: [
    { name: "Chicken Lollipop", qty: 1 },
    { name: "Schezwan Fried Rice", qty: 1 },
  ]},
  { number: 377, minutesAgo: 28, source: "dine-in", items: [
    { name: "Idli (4pc)", qty: 1 },
    { name: "Medu Vada (2pc)", qty: 1 },
    { name: "Sambhar Bowl", qty: 1 },
  ]},
  { number: 378, minutesAgo: 29, source: "takeaway", items: [
    { name: "Kaju Katli (250g)", qty: 1 },
    { name: "Soan Papdi (250g)", qty: 1 },
  ]},
  { number: 379, minutesAgo: 30, source: "zomato", extId: "Z-8036703079", items: [
    { name: "Chole Bhature", qty: 2 },
    { name: "Lassi Sweet", qty: 2 },
  ]},
  { number: 380, minutesAgo: 31, source: "swiggy", extId: "S-235893080", items: [
    { name: "Pav Bhaji", qty: 2 },
    { name: "Masala Pav", qty: 2 },
  ]},
  { number: 381, minutesAgo: 32, source: "dine-in", items: [
    { name: "Veg Hakka Noodles", qty: 1 },
    { name: "Gobi Manchurian", qty: 1 },
    { name: "Coke 500ml", qty: 1 },
  ]},
  { number: 382, minutesAgo: 33, source: "takeaway", items: [
    { name: "Mango Lassi", qty: 3 },
  ]},
  { number: 383, minutesAgo: 34, source: "zomato", extId: "Z-8036703083", items: [
    { name: "Onion Dosa", qty: 2 },
    { name: "Filter Coffee", qty: 2 },
  ]},
  { number: 384, minutesAgo: 35, source: "swiggy", extId: "S-235893084", items: [
    { name: "Dal Makhani", qty: 1 },
    { name: "Butter Naan", qty: 3 },
    { name: "Jeera Rice", qty: 1 },
  ]},
  { number: 385, minutesAgo: 36, source: "dine-in", items: [
    { name: "Samosa (2pc)", qty: 2 },
    { name: "Masala Chai", qty: 3 },
  ]},
];

const cdsMock: CdsOrder[] = cdsSeeds.map((s) => ({
  id: `cds-${s.number}`,
  number: s.number,
  placedAt: formatTime(s.minutesAgo),
  minutesAgo: s.minutesAgo,
  source: s.source,
  extId: s.extId,
  items: s.items.map((it, i) => ({
    id: `c-${s.number}-${i}`,
    name: it.name,
    qty: it.qty,
  })),
}));

export function getMockCdsOrders(): CdsOrder[] {
  return cdsMock.map((o) => ({ ...o, items: o.items.map((i) => ({ ...i })) }));
}
