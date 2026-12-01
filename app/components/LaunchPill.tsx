"use client";

import { useEffect, useState } from "react";

// Reads the launch date from the stock file and counts down on the shopper's own clock.
export default function LaunchPill({ launchDate }: { launchDate: string }) {
  const [y, m, d] = launchDate.split("-").map(Number);
  const dayMonth = new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "long" }).format(
    new Date(y, m - 1, d),
  );
  const [label, setLabel] = useState(`Esce il ${dayMonth}`);

  useEffect(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const days = Math.round((new Date(y, m - 1, d).getTime() - today.getTime()) / 86_400_000);
    if (days === 1) setLabel("Esce domani");
    else if (days <= 0) setLabel("Disponibile ora");
  }, [y, m, d]);

  return (
    <span className="inline-flex h-7 items-center rounded-full bg-volt px-3 text-xs font-bold uppercase tracking-[0.08em] text-ink">
      {label}
    </span>
  );
}
