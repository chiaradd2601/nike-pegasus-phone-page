import Image from "next/image";
import LaunchPill from "./LaunchPill";
import mainPhoto from "@/public/pegasus-main.jpg";

// Main product photo in a fixed 270 px tall box: the space is held before the
// image arrives, so the size grid below never moves.
export default function Hero({ launchDate, alt }: { launchDate: string; alt: string }) {
  return (
    <div data-testid="main-photo" className="relative h-[270px] overflow-hidden bg-[#f5f5f5]">
      <Image
        src={mainPhoto}
        alt={alt}
        fill
        preload
        sizes="(max-width: 480px) 100vw, 480px"
        className="object-cover"
      />
      <div className="absolute left-4 top-4">
        <LaunchPill launchDate={launchDate} />
      </div>
    </div>
  );
}
