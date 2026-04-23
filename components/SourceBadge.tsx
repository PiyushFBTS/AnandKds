import { Bike, Store, ShoppingBag, Utensils } from "lucide-react";
import type { OrderSource } from "@/lib/mockOrders";

const META: Record<
  OrderSource,
  { label: string; icon: typeof Bike; className: string }
> = {
  zomato: {
    label: "Zomato",
    icon: Bike,
    className: "bg-rose-50 text-rose-700 ring-rose-200",
  },
  swiggy: {
    label: "Swiggy",
    icon: Bike,
    className: "bg-orange-50 text-orange-700 ring-orange-200",
  },
  "dine-in": {
    label: "Dine-in",
    icon: Utensils,
    className: "bg-sky-50 text-sky-700 ring-sky-200",
  },
  takeaway: {
    label: "Takeaway",
    icon: ShoppingBag,
    className: "bg-slate-50 text-slate-700 ring-slate-200",
  },
};

export function SourceBadge({ source }: { source: OrderSource }) {
  const meta = META[source] ?? {
    label: source,
    icon: Store,
    className: "bg-slate-50 text-slate-700 ring-slate-200",
  };
  const Icon = meta.icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${meta.className}`}
    >
      <Icon className="h-3.5 w-3.5" />
      {meta.label}
    </span>
  );
}
