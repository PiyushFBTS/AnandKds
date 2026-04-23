"use client";

import { Check, Timer, CheckCircle2, StickyNote } from "lucide-react";
import type { Order } from "@/lib/mockOrders";
import { SourceBadge } from "./SourceBadge";

type Status = "new" | "cooking" | "ready" | "delivered";

type Variant = "kitchen" | "delivery";

type Props = {
  order: Order;
  variant?: Variant;
  onBumpItem: (itemId: string) => void;
  onBumpAll: (orderId: string) => void;
  onDeliver: (orderId: string) => void;
};

const LABELS: Record<Variant, {
  item: string;
  itemDone: string;
  all: string;
  ready: string;
}> = {
  kitchen: {
    item: "Bump",
    itemDone: "Done",
    all: "Bump all",
    ready: "Mark delivered",
  },
  delivery: {
    item: "Deliver",
    itemDone: "Delivered",
    all: "Deliver all",
    ready: "Complete",
  },
};

function statusOf(order: Order): Status {
  const any = order.items.some((i) => i.bumped);
  const all = order.items.every((i) => i.bumped);
  if (order.minutesAgo < 0) return "delivered"; // not used currently
  if (all) return "ready";
  if (any) return "cooking";
  return "new";
}

const STATUS_META: Record<
  Status,
  { label: string; pill: string; header: string }
> = {
  new: {
    label: "New",
    pill: "bg-blue-100 text-blue-800 ring-1 ring-blue-200",
    header: "bg-gradient-to-r from-slate-50 to-white",
  },
  cooking: {
    label: "Cooking",
    pill: "bg-amber-100 text-amber-900 ring-1 ring-amber-200",
    header: "bg-gradient-to-r from-amber-50 to-white",
  },
  ready: {
    label: "Ready",
    pill: "bg-emerald-100 text-emerald-800 ring-1 ring-emerald-200 animate-pulse-ring",
    header: "bg-gradient-to-r from-emerald-50 to-white",
  },
  delivered: {
    label: "Delivered",
    pill: "bg-slate-200 text-slate-700 ring-1 ring-slate-300",
    header: "bg-gradient-to-r from-slate-100 to-slate-50",
  },
};

export function OrderCard({
  order,
  variant = "kitchen",
  onBumpItem,
  onBumpAll,
  onDeliver,
}: Props) {
  const status = statusOf(order);
  const meta = STATUS_META[status];
  const labels = LABELS[variant];
  const elapsed = `${order.minutesAgo} min ago`;

  return (
    <article className="group animate-fade-in overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-slate-200 transition hover:shadow-lg">
      {/* Header */}
      <header
        className={`flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-3 ${meta.header}`}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm">
            <span className="text-sm font-bold">#{order.number}</span>
          </div>
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              Order {order.number}
            </div>
            <div className="flex items-center gap-1 text-xs text-slate-500">
              <Timer className="h-3 w-3" />
              {order.placedAt} · {elapsed}
            </div>
          </div>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-bold ${meta.pill}`}>
          {meta.label}
        </span>
      </header>

      {/* Instructions */}
      {order.instructions && (
        <div className="flex items-start gap-2 border-b border-amber-100 bg-amber-50/70 px-4 py-2.5 text-xs text-amber-900">
          <StickyNote className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>
            <span className="font-semibold">Note:</span> {order.instructions}
          </span>
        </div>
      )}

      {/* Items */}
      <ul className="divide-y divide-slate-100">
        {order.items.map((item) => (
          <li
            key={item.id}
            className={`flex items-center justify-between gap-3 px-4 py-3 transition ${
              item.bumped ? "bg-emerald-50/40" : ""
            }`}
          >
            <div className="flex min-w-0 items-center gap-3">
              <span
                className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-bold ${
                  item.bumped
                    ? "bg-emerald-100 text-emerald-800 ring-1 ring-emerald-200"
                    : "bg-slate-100 text-slate-700 ring-1 ring-slate-200"
                }`}
              >
                {item.qty}
              </span>
              <span
                className={`truncate text-sm font-medium ${
                  item.bumped
                    ? "text-slate-400 line-through"
                    : "text-slate-900"
                }`}
                title={item.name}
              >
                {item.name}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onBumpItem(item.id)}
              disabled={item.bumped}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                item.bumped
                  ? "bg-emerald-500 text-white shadow-sm"
                  : "bg-slate-900 text-white hover:bg-brand-600 active:scale-95"
              } disabled:cursor-default`}
              aria-label={item.bumped ? labels.itemDone : labels.item}
            >
              <Check className="h-3.5 w-3.5" />
              {item.bumped ? labels.itemDone : labels.item}
            </button>
          </li>
        ))}
      </ul>

      {/* Footer */}
      <footer className="flex items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/60 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <SourceBadge source={order.source} />
          {order.extId && (
            <span className="truncate text-[11px] font-mono text-slate-500">
              {order.extId}
            </span>
          )}
        </div>
        {status === "ready" ? (
          <button
            type="button"
            onClick={() => onDeliver(order.id)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700 active:scale-95"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {labels.ready}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onBumpAll(order.id)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-brand-300 hover:text-brand-700 active:scale-95"
          >
            {labels.all}
          </button>
        )}
      </footer>
    </article>
  );
}
