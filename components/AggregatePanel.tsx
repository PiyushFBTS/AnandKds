import { Layers } from "lucide-react";
import type { Order } from "@/lib/mockOrders";

export function AggregatePanel({ orders }: { orders: Order[] }) {
  const pending = aggregatePending(orders);
  const totalItems = pending.reduce((s, x) => s + x.qty, 0);

  return (
    <aside className="sticky top-4 h-fit rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-5 text-white shadow-soft">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/20">
            <Layers className="h-4 w-4" />
          </div>
          <div>
            <div className="text-[10px] font-medium uppercase tracking-wider text-white/60">
              Batch view
            </div>
            <h3 className="text-sm font-semibold">Pending to cook</h3>
          </div>
        </div>
        <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-bold ring-1 ring-white/20">
          {totalItems}
        </span>
      </div>

      {pending.length === 0 ? (
        <div className="rounded-xl bg-white/5 py-8 text-center text-sm text-white/70 ring-1 ring-white/10">
          All caught up!
        </div>
      ) : (
        <ul className="space-y-2">
          {pending.map((p) => (
            <li
              key={p.name}
              className="flex items-center justify-between gap-3 rounded-xl bg-white/5 px-3 py-2.5 ring-1 ring-white/10 transition hover:bg-white/10"
            >
              <span className="truncate text-sm font-medium text-white/95">
                {p.name}
              </span>
              <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-700 px-2 text-xs font-bold text-white shadow">
                {p.qty}
              </span>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}

function aggregatePending(orders: Order[]) {
  const map = new Map<string, number>();
  for (const o of orders) {
    for (const i of o.items) {
      if (i.bumped) continue;
      map.set(i.name, (map.get(i.name) ?? 0) + i.qty);
    }
  }
  return Array.from(map.entries())
    .map(([name, qty]) => ({ name, qty }))
    .sort((a, b) => b.qty - a.qty);
}
