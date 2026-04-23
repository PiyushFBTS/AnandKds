import type { LucideIcon } from "lucide-react";
import { ChefHat, Flame, Cookie, Bike, Monitor, Package } from "lucide-react";

export type StationId =
  | "south"
  | "north"
  | "snacks"
  | "delivery"
  | "cds"
  | "cds-delivery";

export type StationIconName =
  | "chef-hat"
  | "flame"
  | "cookie"
  | "bike"
  | "monitor"
  | "package";

// Plain, serializable — safe to pass across the server/client boundary.
export type Station = {
  id: StationId;
  name: string;
  short: string;
  description: string;
  iconName: StationIconName;
  gradient: string;
  accent: string;
  showAggregate: boolean;
  href?: string; // overrides default /kds/<id> routing
};

export const STATIONS: Station[] = [
  {
    id: "south",
    name: "South Indian",
    short: "South",
    description: "Dosa, idli, vada, uttapam",
    iconName: "chef-hat",
    gradient: "from-amber-400 via-brand-500 to-brand-700",
    accent: "bg-amber-100 text-amber-900 ring-1 ring-amber-200",
    showAggregate: true,
  },
  {
    id: "north",
    name: "North Indian",
    short: "North",
    description: "Curries, tandoor, breads",
    iconName: "flame",
    gradient: "from-rose-500 via-brand-600 to-brand-800",
    accent: "bg-rose-100 text-rose-900 ring-1 ring-rose-200",
    showAggregate: true,
  },
  {
    id: "snacks",
    name: "Snacks",
    short: "Snacks",
    description: "Burgers, fries, wraps",
    iconName: "cookie",
    gradient: "from-emerald-500 via-teal-600 to-brand-800",
    accent: "bg-emerald-100 text-emerald-900 ring-1 ring-emerald-200",
    showAggregate: true,
  },
  {
    id: "delivery",
    name: "Delivery",
    short: "Delivery",
    description: "Swiggy, Zomato, dispatch",
    iconName: "bike",
    gradient: "from-slate-700 via-brand-800 to-brand-600",
    accent: "bg-brand-100 text-brand-900 ring-1 ring-brand-200",
    showAggregate: false,
  },
  {
    id: "cds",
    name: "Customer Display",
    short: "CDS",
    description: "In-store · dine-in & takeaway",
    iconName: "monitor",
    gradient: "from-brand-600 via-brand-700 to-brand-900",
    accent: "bg-brand-100 text-brand-900 ring-1 ring-brand-200",
    showAggregate: false,
    href: "/cds",
  },
  {
    id: "cds-delivery",
    name: "Delivery Display",
    short: "Delivery",
    description: "Swiggy & Zomato · ready for rider",
    iconName: "package",
    gradient: "from-orange-500 via-rose-500 to-rose-700",
    accent: "bg-rose-100 text-rose-900 ring-1 ring-rose-200",
    showAggregate: false,
    href: "/cds/delivery",
  },
];

const ICONS: Record<StationIconName, LucideIcon> = {
  "chef-hat": ChefHat,
  flame: Flame,
  cookie: Cookie,
  bike: Bike,
  monitor: Monitor,
  package: Package,
};

export function getStationIcon(name: StationIconName): LucideIcon {
  return ICONS[name];
}

export function getStation(id: string): Station | undefined {
  return STATIONS.find((s) => s.id === id);
}
