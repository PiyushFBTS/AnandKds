"use client";

import { useMemo, useState } from "react";
import { Filter, Search, Inbox } from "lucide-react";
import type { Station } from "@/lib/stations";
import type { Order } from "@/lib/mockOrders";
import { OrderCard } from "@/components/OrderCard";
import { AggregatePanel } from "@/components/AggregatePanel";

type FilterKey = "all" | "new" | "cooking" | "ready";

export function StationBoard({
  station,
  initialOrders,
}: {
  station: Station;
  initialOrders: Order[];
}) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterKey>("all");

  const bumpItem = (itemId: string) =>
    setOrders((prev) =>
      prev.map((o) => ({
        ...o,
        items: o.items.map((i) =>
          i.id === itemId ? { ...i, bumped: true } : i,
        ),
      })),
    );

  const bumpAll = (orderId: string) =>
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? { ...o, items: o.items.map((i) => ({ ...i, bumped: true })) }
          : o,
      ),
    );

  const deliver = (orderId: string) =>
    setOrders((prev) => prev.filter((o) => o.id !== orderId));

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((o) => {
      const status = deriveStatus(o);
      if (filter !== "all" && status !== filter) return false;
      if (!q) return true;
      return (
        String(o.number).includes(q) ||
        (o.extId ?? "").toLowerCase().includes(q) ||
        o.items.some((i) => i.name.toLowerCase().includes(q))
      );
    });
  }, [orders, query, filter]);

  const counts = useMemo(() => countByStatus(orders), [orders]);

  return (
    <div className="mx-auto max-w-[1600px] px-6 py-6">
      {/* Page heading + search */}
      <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Live orders
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            {station.name}{" "}
            <span className="ml-1 text-slate-400">
              · {filtered.length} visible
            </span>
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search order #, item, or ext ID"
              className="w-72 rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm shadow-sm outline-none transition focus:border-brand-400 focus:ring-4 focus:ring-brand-100"
            />
          </div>
        </div>
      </div>

      {/* Filter chips */}
      <div className="mb-6 flex items-center gap-2 overflow-x-auto pb-1">
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
          <Filter className="h-3.5 w-3.5" /> Filter
        </span>
        <FilterChip
          active={filter === "all"}
          onClick={() => setFilter("all")}
          label="All"
          count={orders.length}
        />
        <FilterChip
          active={filter === "new"}
          onClick={() => setFilter("new")}
          label="New"
          count={counts.new}
          tone="blue"
        />
        <FilterChip
          active={filter === "cooking"}
          onClick={() => setFilter("cooking")}
          label="Cooking"
          count={counts.cooking}
          tone="amber"
        />
        <FilterChip
          active={filter === "ready"}
          onClick={() => setFilter("ready")}
          label="Ready"
          count={counts.ready}
          tone="emerald"
        />
      </div>

      {/* Body: grid + optional aggregate */}
      <div
        className={`grid gap-6 ${
          station.showAggregate ? "lg:grid-cols-[1fr_320px]" : ""
        }`}
      >
        <section>
          {filtered.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((o) => (
                <OrderCard
                  key={o.id}
                  order={o}
                  variant={station.id === "delivery" ? "delivery" : "kitchen"}
                  onBumpItem={bumpItem}
                  onBumpAll={bumpAll}
                  onDeliver={deliver}
                />
              ))}
            </div>
          )}
        </section>

        {station.showAggregate && <AggregatePanel orders={orders} />}
      </div>
    </div>
  );
}

type DerivedStatus = "new" | "cooking" | "ready";

function deriveStatus(o: Order): DerivedStatus {
  const any = o.items.some((i) => i.bumped);
  const all = o.items.every((i) => i.bumped);
  if (all) return "ready";
  if (any) return "cooking";
  return "new";
}

function countByStatus(orders: Order[]) {
  const c: Record<DerivedStatus, number> = { new: 0, cooking: 0, ready: 0 };
  for (const o of orders) c[deriveStatus(o)]++;
  return c;
}

function FilterChip({
  active,
  onClick,
  label,
  count,
  tone = "slate",
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
  tone?: "slate" | "blue" | "amber" | "emerald";
}) {
  const tones = {
    slate: "bg-slate-900 text-white",
    blue: "bg-blue-600 text-white",
    amber: "bg-amber-500 text-white",
    emerald: "bg-emerald-600 text-white",
  } as const;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
        active
          ? `${tones[tone]} shadow-sm`
          : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
      }`}
    >
      {label}
      <span
        className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-bold ${
          active
            ? "bg-white/20 text-white"
            : "bg-slate-100 text-slate-600"
        }`}
      >
        {count}
      </span>
    </button>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/60 py-20 text-center">
      <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
        <Inbox className="h-6 w-6 text-slate-500" />
      </div>
      <h3 className="text-base font-semibold text-slate-900">No orders here</h3>
      <p className="mt-1 text-sm text-slate-500">
        Try clearing your search or filter.
      </p>
    </div>
  );
}
