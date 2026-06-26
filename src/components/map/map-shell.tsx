import { MapPin } from "./map-pin";
import type { MapPoint } from "./types";

type MapShellProps = {
  points: MapPoint[];
};

export function MapShell({ points }: MapShellProps) {
  return (
    <div className="w-full">
      <div className="mb-3 flex items-center justify-between gap-4">
        <h2 className="text-base font-semibold">Pin locations</h2>
        <span className="rounded-full border border-[#c9b99d] bg-white px-3 py-1 text-xs font-medium text-[#5b6058]">
          Provider pending
        </span>
      </div>

      <div className="relative min-h-[520px] overflow-hidden rounded-lg border border-[#c9b99d] bg-[#dce8de] shadow-sm">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(32,33,29,0.08)_1px,transparent_1px),linear-gradient(180deg,rgba(32,33,29,0.08)_1px,transparent_1px)] bg-[size:64px_64px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_35%,rgba(47,109,79,0.32),transparent_18%),radial-gradient(circle_at_70%_58%,rgba(40,92,122,0.26),transparent_21%),radial-gradient(circle_at_48%_72%,rgba(217,79,61,0.2),transparent_16%)]" />
        <div className="absolute left-[18%] top-[25%] h-[42%] w-[58%] rotate-[-8deg] rounded-[48%] border border-[#7d987d]/50 bg-[#eef4ef]/70" />
        <div className="absolute left-[46%] top-[17%] h-[52%] w-[32%] rotate-[16deg] rounded-[46%] border border-[#7194a9]/50 bg-[#e5eef2]/60" />
        <div className="absolute bottom-5 left-5 rounded-md border border-white/70 bg-white/80 px-3 py-2 text-xs font-medium text-[#5b6058] backdrop-blur">
          Static scaffold preview
        </div>

        {points.map((point) => (
          <MapPin key={point.id} point={point} />
        ))}
      </div>
    </div>
  );
}
