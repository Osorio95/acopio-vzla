import type { MapPoint } from "./types";

type MapTooltipProps = {
  point: MapPoint;
};

export function MapTooltip({ point }: MapTooltipProps) {
  return (
    <span className="pointer-events-none absolute bottom-7 left-1/2 z-20 hidden w-56 -translate-x-1/2 rounded-md border border-[#c9b99d] bg-white px-3 py-2 text-left shadow-lg shadow-black/15 group-hover:block group-focus-visible:block">
      <span className="block text-sm font-semibold text-[#20211d]">
        {point.label}
      </span>
      <span className="mt-1 block text-xs leading-5 text-[#5b6058]">
        {point.description}
      </span>
      <span className="mt-2 inline-flex rounded-full bg-[#eef4ef] px-2 py-1 text-[11px] font-semibold text-[#2f6d4f]">
        {point.status}
      </span>
    </span>
  );
}
