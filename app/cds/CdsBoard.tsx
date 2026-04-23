"use client";

import { useMemo } from "react";
import { PackageCheck } from "lucide-react";
import {
  getMockCdsOrders,
  type CdsOrder,
  type OrderSource,
} from "@/lib/mockOrders";
import { SourceBadge } from "@/components/SourceBadge";

type Props = {
  sources?: OrderSource[];
  title?: string;
  subtitle?: string;
};

export function CdsBoard({ sources, title, subtitle }: Props = {}) {
  const orders = useMemo<CdsOrder[]>(() => getMockCdsOrders(), []);
  const allowSource = (s: OrderSource) => !sources || sources.includes(s);
  const visible = orders.filter(
    (o) => o.items.length > 0 && allowSource(o.source),
  );

  const totals = visible.reduce(
    (acc, o) => {
      acc.orders += 1;
      acc.items += o.items.reduce((s, i) => s + i.qty, 0);
      return acc;
    },
    { orders: 0, items: 0 },
  );

  // Pace the scroll roughly with the content length.
  // Tweak the multiplier to taste; smaller = faster.
  const durationSeconds = Math.max(30, visible.length * 2.5);

  return (
    <div className="mx-auto flex max-w-[1800px] flex-col px-6 pt-6 pb-4 h-[calc(100vh-72px)]">
      {/* Compact page heading */}
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/60">
            <PackageCheck className="h-3.5 w-3.5" />
            {subtitle ?? "Ready for delivery"}
          </div>
          <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
            {title ?? "Items awaiting dispatch"}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <Stat label="Orders" value={totals.orders} />
          <Stat label="Items" value={totals.items} tone="emerald" />
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center rounded-3xl border border-dashed border-white/20 bg-white/5 text-center">
          <PackageCheck className="mb-3 h-10 w-10 text-white/40" />
          <h3 className="text-xl font-semibold">All orders delivered</h3>
          <p className="mt-1 text-sm text-white/60">
            Newly prepared items will appear here.
          </p>
        </div>
      ) : (
        <div
          className="marquee-hoverable relative flex-1 overflow-hidden mask-fade-y"
          style={
            { "--marquee-duration": `${durationSeconds}s` } as React.CSSProperties
          }
        >
          {/* Inner track: render the list twice so the loop is seamless */}
          <div className="animate-marquee-up will-change-transform">
            <OrdersGrid orders={visible} />
            <div aria-hidden>
              <OrdersGrid orders={visible} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function OrdersGrid({ orders }: { orders: CdsOrder[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 pb-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
      {orders.map((o) => (
        <OrderTile key={o.id} order={o} />
      ))}
    </div>
  );
}

function OrderTile({ order }: { order: CdsOrder }) {
  const totalQty = order.items.reduce((s, i) => s + i.qty, 0);
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-white/[0.06] shadow-lg ring-1 ring-white/10 backdrop-blur transition hover:bg-white/[0.09] hover:ring-white/20">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3 py-2.5">
        <div className="flex items-baseline gap-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-white/50">
            #
          </span>
          <span className="text-2xl font-extrabold tracking-tight">
            {order.number}
          </span>
        </div>
        <SourceBadge source={order.source} />
      </div>

      {/* Item list */}
      <ul className="flex-1 divide-y divide-white/5 px-3 py-2">
        {order.items.map((i) => (
          <li
            key={i.id}
            className="flex items-center gap-2.5 py-1.5 text-sm"
          >
            <span className="inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-brand-400 to-brand-700 px-1.5 text-[11px] font-bold text-white shadow-sm">
              {i.qty}
            </span>
            <span className="truncate font-medium text-white/95" title={i.name}>
              {i.name}
            </span>
          </li>
        ))}
      </ul>

      {/* Footer */}
      <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] text-white/60">
        <span className="font-mono">{order.placedAt}</span>
        <span className="inline-flex items-center gap-1">
          <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          {totalQty} {totalQty === 1 ? "item" : "items"}
        </span>
      </div>
    </article>
  );
}

function Stat({
  label,
  value,
  tone = "slate",
}: {
  label: string;
  value: number;
  tone?: "slate" | "emerald";
}) {
  const tones = {
    slate: "from-white/10 to-white/5 ring-white/15",
    emerald:
      "from-emerald-400/20 to-teal-500/10 ring-emerald-300/30 text-emerald-50",
  } as const;
  return (
    <div
      className={`flex items-baseline gap-2 rounded-2xl bg-gradient-to-br ${tones[tone]} px-4 py-2 ring-1`}
    >
      <span className="text-2xl font-extrabold tracking-tight">{value}</span>
      <span className="text-[10px] font-semibold uppercase tracking-wider text-white/70">
        {label}
      </span>
    </div>
  );
}
