import { notFound } from "next/navigation";
import { getStation } from "@/lib/stations";
import { Header } from "@/components/Header";
import { CdsBoard } from "../CdsBoard";
import type { OrderSource } from "@/lib/mockOrders";

const VIEW_META: Record<
  string,
  {
    sources: OrderSource[];
    stationId: "cds-delivery";
    kdsId: string;
    title: string;
    subtitle: string;
  }
> = {
  delivery: {
    sources: ["swiggy", "zomato"],
    stationId: "cds-delivery",
    kdsId: "CDS-DEL",
    title: "Delivery — awaiting pickup",
    subtitle: "Swiggy & Zomato · ready for rider",
  },
};

export default async function FilteredCdsPage({
  params,
}: {
  params: Promise<{ source: string }>;
}) {
  const { source } = await params;
  const meta = VIEW_META[source];
  if (!meta) return notFound();
  const station = getStation(meta.stationId);
  if (!station) return notFound();

  return (
    <main className="min-h-screen bg-gradient-to-br from-brand-900 via-slate-900 to-brand-800 text-white">
      <Header station={station} kdsId={meta.kdsId} />
      <CdsBoard
        sources={meta.sources}
        title={meta.title}
        subtitle={meta.subtitle}
      />
    </main>
  );
}
