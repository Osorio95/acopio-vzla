import { MapTooltip } from "./map-tooltip";
import type { MapPoint } from "./types";

type MapPinProps = {
  point: MapPoint;
};

export function MapPin({ point }: MapPinProps) {
  return (
    <button
      type="button"
      aria-label={point.label}
      className="group absolute z-10 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#d94f3d] shadow-md shadow-black/25 outline-none ring-4 ring-white/90 transition hover:scale-110 focus-visible:scale-110 focus-visible:ring-[#285c7a]"
      style={{
        left: `${point.position.x}%`,
        top: `${point.position.y}%`,
      }}
    >
      <span className="h-2.5 w-2.5 rounded-full bg-white" />
      <MapTooltip point={point} />
    </button>
  );
}
