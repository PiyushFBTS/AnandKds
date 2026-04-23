import Link from "next/link";
import { ArrowRight, UtensilsCrossed } from "lucide-react";
import { STATIONS, getStationIcon } from "@/lib/stations";

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-cream">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-60" />
      <div className="pointer-events-none absolute -top-40 -left-40 h-[480px] w-[480px] rounded-full bg-brand-300/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[520px] w-[520px] rounded-full bg-brand-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 py-14">
        {/* Brand header */}
        <div className="mb-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-soft">
              <UtensilsCrossed className="h-6 w-6" />
            </div>
            <div className="leading-tight">
              <div className="brand-wordmark text-lg text-brand-600">
                ANAND
              </div>
              <div className="text-[10px] font-medium uppercase tracking-[0.25em] text-brand-800/70">
                Sweets &amp; Savouries
              </div>
            </div>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-brand-200 bg-white/70 px-4 py-1.5 text-sm text-brand-800 shadow-sm backdrop-blur sm:flex">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
            System ready
          </div>
        </div>

        {/* Title */}
        <div className="mb-10 max-w-2xl">
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-brand-900 sm:text-5xl">
            Select your{" "}
            <span className="bg-gradient-to-r from-brand-500 via-brand-600 to-brand-800 bg-clip-text text-transparent">
              station
            </span>
          </h1>
          <p className="mt-3 text-base text-brand-800/70">
            Choose a screen to start your shift. Each station shows only the
            orders it needs to prepare or serve.
          </p>
        </div>

        {/* Station grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STATIONS.map((s) => {
            const Icon = getStationIcon(s.iconName);
            const href = s.href ?? `/kds/${s.id}`;
            const isCustomerScreen = s.id.startsWith("cds");
            return (
              <Link
                key={s.id}
                href={href}
                className="group relative overflow-hidden rounded-3xl bg-white p-0.5 shadow-soft ring-1 ring-brand-200/70 transition-all hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:shadow-glow"
              >
                {/* Gradient border on hover */}
                <div
                  className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${s.gradient} opacity-0 transition-opacity group-hover:opacity-100`}
                  aria-hidden
                />
                <div className="relative flex h-full flex-col justify-between rounded-[22px] bg-white p-6">
                  <div>
                    <div
                      className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${s.gradient} text-white shadow-soft`}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                    <h2 className="mt-5 text-xl font-semibold tracking-tight text-brand-900">
                      {s.name}
                    </h2>
                    <p className="mt-1 text-sm text-brand-800/60">
                      {s.description}
                    </p>
                  </div>
                  <div className="mt-8 flex items-center justify-between">
                    <span className="text-xs font-medium uppercase tracking-wider text-brand-700/60">
                      {isCustomerScreen ? "Customer screen" : "Kitchen screen"}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand-900 px-3 py-1.5 text-xs font-medium text-cream transition-all group-hover:bg-brand-600 group-hover:pr-4">
                      Open
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <footer className="mt-16 text-center text-xs text-brand-800/50">
          Demo build · APIs coming soon
        </footer>
      </div>
    </main>
  );
}
