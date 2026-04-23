import { getStation } from "@/lib/stations";
import { Header } from "@/components/Header";
import { CdsBoard } from "./CdsBoard";

export default function CdsPage() {
  const station = getStation("cds")!;
  return (
    <main className="min-h-screen bg-gradient-to-br from-brand-900 via-slate-900 to-brand-800 text-white">
      <Header station={station} kdsId="CDS-01" />
      <CdsBoard
        sources={["dine-in", "takeaway"]}
        title="Now serving"
        subtitle="In-store · ready for pickup"
      />
    </main>
  );
}
