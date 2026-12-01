import LaunchPill from "./LaunchPill";

// Grey stand-in for the main photo: 375 × 270 on a phone, no real image.
export default function Hero({ launchDate, modelNumber }: { launchDate: string; modelNumber: string }) {
  return (
    <div
      data-testid="main-photo"
      role="img"
      aria-label="Spazio per la foto principale della scarpa"
      className="relative h-[270px] overflow-hidden bg-gradient-to-br from-mist to-fog"
    >
      <span
        aria-hidden
        className="absolute -bottom-[58px] -left-2 select-none text-[220px] font-black leading-none tracking-[-0.06em] text-white/60"
      >
        {modelNumber}
      </span>

      <div aria-hidden className="absolute right-[calc(50%+96px)] top-[calc(72%-34px)] flex flex-col items-end gap-1.5">
        <span className="run-in block h-0.5 w-12 rounded-full bg-ink" />
        <span className="run-in block h-0.5 w-8 rounded-full bg-ink [animation-delay:40ms]" />
        <span className="run-in block h-0.5 w-5 rounded-full bg-ink [animation-delay:80ms]" />
      </div>

      <div
        aria-hidden
        className="absolute left-1/2 top-[calc(72%-9px)] h-[18px] w-[180px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.18)_0%,rgba(0,0,0,0)_70%)]"
      />

      <div className="absolute left-4 top-4">
        <LaunchPill launchDate={launchDate} />
      </div>
    </div>
  );
}
