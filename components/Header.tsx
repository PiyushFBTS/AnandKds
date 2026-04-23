import Link from "next/link";
import { LogOut } from "lucide-react";
import { Clock } from "./Clock";
import type { Station } from "@/lib/stations";

type Props = {
  station: Station;
  kdsId?: string;
};

export function Header({ station, kdsId = "KDS-01" }: Props) {
  return (
    <header className="relative overflow-hidden bg-gradient-to-r from-brand-800 via-brand-700 to-brand-500 text-white shadow-lg">
      {/* Decorative pattern */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.35) 0, transparent 40%), radial-gradient(circle at 80% 70%, rgba(255,200,120,0.35) 0, transparent 45%)",
        }}
      />
      <div className="relative mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-6 py-3.5">
        <div className="flex items-center gap-4">
          <Link href="/" className="group flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/30 backdrop-blur transition-transform group-hover:scale-105">
              <span className="brand-wordmark text-base leading-none text-white">
                A
              </span>
            </div>
            <div className="leading-tight">
              <div className="brand-wordmark text-lg text-white">
                ANAND
              </div>
              <div className="text-[9px] font-medium uppercase tracking-[0.22em] text-white/80">
                Sweets &amp; Savouries
              </div>
            </div>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <span
            className={`hidden items-center rounded-full px-4 py-1.5 text-sm font-semibold sm:inline-flex ${station.accent}`}
          >
            {station.name}
          </span>
          <span className="hidden rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider ring-1 ring-white/20 md:inline-block">
            {kdsId}
          </span>
          <Clock />
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-700 shadow-sm ring-1 ring-black/5 transition-all hover:bg-brand-50 hover:text-brand-800"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Link>
        </div>
      </div>
    </header>
  );
}
