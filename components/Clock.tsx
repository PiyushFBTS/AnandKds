"use client";

import { useEffect, useState } from "react";
import { Clock as ClockIcon } from "lucide-react";

export function Clock() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const tick = () => {
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }),
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-mono text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-black/5">
      <ClockIcon className="h-4 w-4 text-brand-500" />
      {time || "--:--:-- --"}
    </div>
  );
}
