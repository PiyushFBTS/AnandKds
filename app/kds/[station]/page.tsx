import { notFound } from "next/navigation";
import { getStation } from "@/lib/stations";
import { getMockOrders } from "@/lib/mockOrders";
import { Header } from "@/components/Header";
import { StationBoard } from "./StationBoard";

export default async function KdsStationPage({
  params,
}: {
  params: Promise<{ station: string }>;
}) {
  const { station: stationId } = await params;
  const station = getStation(stationId);
  if (!station || station.id.startsWith("cds")) return notFound();

  const initialOrders = getMockOrders(station.id);

  return (
    <main className="min-h-screen bg-cream">
      <Header station={station} />
      <StationBoard station={station} initialOrders={initialOrders} />
    </main>
  );
}
